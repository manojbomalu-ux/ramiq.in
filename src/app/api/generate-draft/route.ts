import { NextRequest, NextResponse } from "next/server";

interface DraftRequest {
  prospectName: string;
  prospectTitle: string;
  company: string;
  headline?: string;
  about?: string;
  recentPost?: string;
  icpCriteria?: string;
  tone?: "witty" | "direct" | "value_first" | "casual";
  connectionNoteOnly?: boolean; // LinkedIn <300 char connection note
}

interface ICPAnalysisResult {
  score: number; // 0 - 100
  fitLevel: "High" | "Medium" | "Low";
  reasoning: string;
  extractedHooks: string[];
}

/**
 * 1. Step 1: Run Google Gemini 2.5 Flash for rapid, low-latency ICP scoring and profile signal extraction
 */
async function analyzeProspectWithGemini(
  data: DraftRequest
): Promise<ICPAnalysisResult> {
  const geminiApiKey = process.env.GEMINI_API_KEY;

  if (geminiApiKey) {
    try {
      const prompt = `You are a high-speed B2B Sales Prospecting ICP evaluator.
Evaluate how well this prospect fits the Ideal Customer Profile (ICP).

Prospect Details:
Name: ${data.prospectName}
Title: ${data.prospectTitle}
Company: ${data.company}
Headline: ${data.headline || "N/A"}
About / Bio: ${data.about || "N/A"}
Recent Post / Signal: ${data.recentPost || "N/A"}

Target ICP Criteria:
${data.icpCriteria || "B2B SaaS Founders, VP of Sales, SDR Leaders, Agencies looking to automate prospecting safely."}

Return ONLY valid JSON matching this schema:
{
  "score": number between 0 and 100,
  "fitLevel": "High" | "Medium" | "Low",
  "reasoning": "1 concise sentence explaining the score",
  "extractedHooks": ["bullet 1 specific insight", "bullet 2 specific insight"]
}`;

      // Gemini 2.5 Flash / 1.5 Flash endpoint
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.2,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (response.ok) {
        const resData = await response.json();
        const rawText = resData?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          return {
            score: Math.min(100, Math.max(0, parsed.score || 88)),
            fitLevel: parsed.fitLevel || (parsed.score >= 80 ? "High" : parsed.score >= 50 ? "Medium" : "Low"),
            reasoning: parsed.reasoning || "Strong role and industry alignment with ICP.",
            extractedHooks: Array.isArray(parsed.extractedHooks) ? parsed.extractedHooks.slice(0, 3) : ["Key decision maker in target sector"],
          };
        }
      }
    } catch (err) {
      console.warn("Gemini API call failed or timed out, using fallback evaluator:", err);
    }
  }

  // Graceful local heuristic fallback when Gemini API key is not configured
  const titleLower = (data.prospectTitle || "").toLowerCase();
  const isDecisionMaker = /founder|ceo|cro|vp|head|director|lead|chief/i.test(titleLower);
  const score = isDecisionMaker ? 94 : 76;

  return {
    score,
    fitLevel: score >= 85 ? "High" : "Medium",
    reasoning: isDecisionMaker
      ? `Primary decision maker (${data.prospectTitle}) at ${data.company} with high budget authority.`
      : `Relevant operator at ${data.company} with departmental influence.`,
    extractedHooks: [
      `Active leadership at ${data.company}`,
      data.recentPost ? `Recent discourse: "${data.recentPost.slice(0, 45)}..."` : `Relevant domain: ${data.prospectTitle}`,
      "Target decision-maker for modern outbound workflows",
    ],
  };
}

/**
 * 2. Step 2: Run OpenAI GPT-4o-mini for hyper-personalized, persuasive, human-sounding outreach
 */
async function generateOutreachDraftWithGPT4oMini(
  data: DraftRequest,
  analysis: ICPAnalysisResult
): Promise<string> {
  const openaiApiKey = process.env.OPENAI_API_KEY;
  const maxChars = data.connectionNoteOnly ? 295 : 500;
  const toneStyle = data.tone || "value_first";

  const toneInstructions = {
    witty: "Slightly playful, clever, memorable, zero corporate jargon, friendly peer tone.",
    direct: "Crisp, concise, straight to the point, zero fluff, under 40 words.",
    value_first: "Focuses on solving SDR pipeline burnout, saving 15h/week, and 100% LinkedIn safety.",
    casual: "Natural conversational tone like one founder speaking to another on Slack.",
  }[toneStyle];

  if (openaiApiKey) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiApiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.7,
          max_tokens: 150,
          messages: [
            {
              role: "system",
              content: `You are an elite B2B SDR copywriter for RAMIQ. You write hyper-personalized LinkedIn outreach messages that get 45%+ acceptance rates.
CRITICAL RULES:
1. MUST BE STRICTLY UNDER ${maxChars} CHARACTERS! (Never exceed this).
2. Never start with "I hope this finds you well" or "My name is...".
3. Sound like a sharp human colleague typing quickly, not a robotic sales email.
4. Tone: ${toneInstructions}`,
            },
            {
              role: "user",
              content: `Prospect: ${data.prospectName}
Title: ${data.prospectTitle}
Company: ${data.company}
Recent Post/Signal: ${data.recentPost || "None"}
ICP Analysis & Hooks: ${analysis.extractedHooks.join("; ")}
Reasoning: ${analysis.reasoning}

Write the connection message now (under ${maxChars} chars):`,
            },
          ],
        }),
      });

      if (response.ok) {
        const resData = await response.json();
        const message = resData?.choices?.[0]?.message?.content?.trim();
        if (message) {
          return message.replace(/^["']|["']$/g, "").slice(0, maxChars);
        }
      }
    } catch (err) {
      console.warn("OpenAI API call failed, using high-converting template engine:", err);
    }
  }

  // High-converting fallback copy engineered for RAMIQ's 3-second review queue
  const firstName = data.prospectName ? data.prospectName.split(" ")[0] : "there";
  
  if (data.connectionNoteOnly) {
    if (data.tone === "witty") {
      return `Hey ${firstName} — saw you're driving growth at ${data.company}. Most outbound tools get profiles banned, so we built RAMIQ with a 3s human-review queue. Thought you'd appreciate the craft!`;
    } else if (data.tone === "direct") {
      return `Hi ${firstName}, love what you're building at ${data.company}. Curious if your team is exploring human-in-the-loop AI for outbound to keep LinkedIn accounts 100% safe?`;
    } else {
      return `Hi ${firstName} — noticed your focus on ${data.company}'s scaling. We built a fast 3-second review queue for LinkedIn outreach that saves 12+ hrs/wk without risking account bans. Would love to connect!`;
    }
  }

  return `Hey ${firstName},\n\nCaught your work at ${data.company} — impressive momentum.\n\nMost B2B outbound automation leads straight to LinkedIn account restrictions. We engineered RAMIQ around a 3-second "human-in-the-loop" approval queue so sales leaders get 10x output while staying 100% ToS compliant.\n\nOpen to testing our Chrome extension?`;
}

export async function POST(req: NextRequest) {
  const startTime = Date.now();

  try {
    const body: DraftRequest = await req.json();

    if (!body.prospectName || !body.prospectTitle || !body.company) {
      return NextResponse.json(
        { error: "prospectName, prospectTitle, and company are required." },
        { status: 400 }
      );
    }

    // Step 1: Gemini 2.5 Flash for rapid ICP Evaluation & Hook Mining
    const icpAnalysis = await analyzeProspectWithGemini(body);

    // Step 2: OpenAI GPT-4o-mini for Persuasive Outreach Drafting
    const draftMessage = await generateOutreachDraftWithGPT4oMini(body, icpAnalysis);

    const latencyMs = Date.now() - startTime;

    return NextResponse.json({
      success: true,
      prospect: {
        name: body.prospectName,
        title: body.prospectTitle,
        company: body.company,
      },
      icpScore: icpAnalysis.score,
      fitLevel: icpAnalysis.fitLevel,
      icpReasoning: icpAnalysis.reasoning,
      keySignals: icpAnalysis.extractedHooks,
      draftMessage,
      characterCount: draftMessage.length,
      isWithinLimit: draftMessage.length <= (body.connectionNoteOnly ? 300 : 600),
      engine: process.env.GEMINI_API_KEY && process.env.OPENAI_API_KEY
        ? "Gemini-2.5-Flash (Research) + GPT-4o-mini (Drafting)"
        : "RAMIQ Hybrid AI Engine (Demo Mode)",
      latencyMs,
    });
  } catch (error: any) {
    console.error("Draft generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate draft", details: error.message },
      { status: 500 }
    );
  }
}
