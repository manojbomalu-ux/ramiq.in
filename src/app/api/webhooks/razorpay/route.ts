import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/firebase";
import { doc, updateDoc, increment, serverTimestamp } from "firebase/firestore";

/**
 * Verify Razorpay Webhook Signature using HMAC SHA-256
 */
function verifyRazorpaySignature(
  rawBody: string,
  signature: string | null,
  secret: string
): boolean {
  if (!signature || !secret) return false;

  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  return crypto.timingSafeEqual(
    Buffer.from(expectedSignature, "utf-8"),
    Buffer.from(signature, "utf-8")
  );
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "rzp_webhook_secret_dev_key";

    // In production, enforce strict signature verification
    const isProduction = process.env.NODE_ENV === "production";
    const isValid = verifyRazorpaySignature(rawBody, signature, webhookSecret);

    if (isProduction && !isValid) {
      console.error("Razorpay webhook signature verification failed.");
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const eventData = JSON.parse(rawBody);
    const event = eventData.event;
    const payload = eventData.payload;

    console.log(`[Razorpay Webhook] Received event: ${event}`);

    // Extract customer notes or metadata passed during checkout
    const payment = payload?.payment?.entity || payload?.order?.entity || {};
    const notes = payment.notes || {};
    const userId = notes.userId || notes.user_id;
    const planType = (notes.planType || notes.plan_type || "").toLowerCase(); // 'starter' (₹799), 'growth' (₹1,999), or 'agency' (₹4,999)
    const amountInPaise = payment.amount || 0; // 79900, 199900, or 499900

    if (userId) {
      const userRef = doc(db, "users", userId);

      switch (event) {
        case "payment.captured":
        case "order.paid": {
          // Determine plan from notes or amount in paise
          let assignedPlan: "starter" | "growth" | "agency" = "starter";
          let addedCredits = 500;

          if (planType === "agency" || amountInPaise >= 499900) {
            assignedPlan = "agency";
            addedCredits = 10000;
          } else if (planType === "growth" || amountInPaise >= 199900) {
            assignedPlan = "growth";
            addedCredits = 2500;
          } else {
            assignedPlan = "starter";
            addedCredits = 500;
          }

          await updateDoc(userRef, {
            plan: assignedPlan,
            credits: increment(addedCredits),
            lastPaymentId: payment.id,
            subscriptionStatus: "active",
            updatedAt: serverTimestamp(),
          });

          console.log(`[Razorpay Webhook] Successfully upgraded user ${userId} to ${assignedPlan} plan (+${addedCredits} credits)`);
          break;
        }

        case "subscription.activated":
        case "subscription.charged": {
          const subscription = payload?.subscription?.entity || {};
          const isGrowth = planType === "growth";
          const assignedPlan = isGrowth ? "growth" : "pro";

          await updateDoc(userRef, {
            plan: assignedPlan,
            subscriptionId: subscription.id,
            subscriptionStatus: "active",
            credits: increment(isGrowth ? 2500 : 750),
            updatedAt: serverTimestamp(),
          });
          break;
        }

        case "subscription.halted":
        case "subscription.cancelled": {
          await updateDoc(userRef, {
            subscriptionStatus: "cancelled",
            updatedAt: serverTimestamp(),
          });
          break;
        }

        default:
          console.log(`Unhandled Razorpay event: ${event}`);
      }
    } else {
      console.warn(`[Razorpay Webhook] Received ${event} without userId in notes metadata.`);
    }

    return NextResponse.json({ status: "success", received: true }, { status: 200 });
  } catch (error: any) {
    console.error("Razorpay webhook processing error:", error);
    return NextResponse.json(
      { error: "Webhook handling failed", details: error.message },
      { status: 500 }
    );
  }
}
