// RAMIQ Chrome Extension Background Service Worker (Manifest V3)

// 1. Enable opening side panel directly on clicking extension icon
chrome.runtime.onInstalled.addListener(() => {
  if (chrome.sidePanel && chrome.sidePanel.setPanelBehavior) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch((error) => {
      console.warn("Could not set panel behavior:", error);
    });
  }
  console.log("RAMIQ Chrome Extension installed. 3-Second Review Queue active.");
});

// 2. Listen for messages from sidepanel.js or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "SCRAPE_ACTIVE_PROFILE") {
    scrapeCurrentActiveTab(sendResponse);
    return true; // Keep message channel open for async response
  }

  if (request.type === "CLICK_CONNECT_BUTTON") {
    triggerConnectClickOnPage(sendResponse);
    return true;
  }
});

// 3. Scrape active LinkedIn profile DOM elements
async function scrapeCurrentActiveTab(callback) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab || !tab.id) {
      callback({ error: "No active tab found" });
      return;
    }

    if (!tab.url || !tab.url.includes("linkedin.com")) {
      callback({
        isLinkedIn: false,
        prospect: null,
        message: "Navigate to a LinkedIn profile to auto-extract details."
      });
      return;
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        // LinkedIn DOM Scraping Selectors
        const nameEl = document.querySelector("h1.text-heading-xlarge, h1.inline.t-24.t-black.t-normal, .pv-top-card--list h1, .v-align-middle");
        const headlineEl = document.querySelector(".text-body-medium.break-words, .pv-top-card--list + div, div.text-body-medium");
        const companyEl = document.querySelector("button[aria-label*='Current company'], .pv-text-details__right-panel .inline-show-more-text, .experience-item h3");
        const aboutEl = document.querySelector("#about ~ .display-flex .inline-show-more-text, section[data-section='about'] .display-flex");
        const recentPostEl = document.querySelector(".feed-shared-update-v2__description .break-words, .update-components-text");

        const name = nameEl ? nameEl.innerText.trim() : "";
        const headline = headlineEl ? headlineEl.innerText.trim() : "";
        const company = companyEl ? companyEl.innerText.trim() : "";
        const about = aboutEl ? aboutEl.innerText.trim() : "";
        const recentPost = recentPostEl ? recentPostEl.innerText.trim() : "";

        return {
          name,
          headline,
          company,
          about,
          recentPost,
          url: window.location.href,
        };
      },
    });

    const data = results?.[0]?.result;
    callback({
      isLinkedIn: true,
      prospect: data,
    });
  } catch (error) {
    console.error("Scraping execution failed:", error);
    callback({ error: error.message });
  }
}

// 4. Trigger human-verified button click on LinkedIn page (ToS safe DOM trigger)
async function triggerConnectClickOnPage(callback) {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) {
      callback({ error: "No tab found" });
      return;
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        // Look for the "Connect" button in top card or more actions menu
        const buttons = Array.from(document.querySelectorAll("button"));
        const connectBtn = buttons.find(b => b.innerText && b.innerText.trim().toLowerCase() === "connect");

        if (connectBtn) {
          connectBtn.click();
          return { clicked: true, method: "direct" };
        }

        return { clicked: false, message: "Connect button not found on top card. May already be connected or requires 'More...' menu." };
      },
    });

    callback(results?.[0]?.result || { clicked: false });
  } catch (err) {
    callback({ error: err.message });
  }
}
