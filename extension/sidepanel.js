// RAMIQ Chrome Extension Sidepanel Logic (3-Second Review Queue)

(function () {
  // State
  let currentLead = null;
  let timerInterval = null;
  let timeLeft = 3.0;
  let isTimerRunning = false;
  let approvedCount = 0;
  let currentTone = "value_first";
  let apiBaseUrl = "http://localhost:3000";
  let icpCriteria = "B2B SaaS Founders, VP Sales, SDR Leads (10-150 employees)";

  // Demo leads for quick preview when not on active LinkedIn profile
  const DEMO_LEADS = [
    {
      name: "Rohan Kamath",
      title: "Co-Founder & CEO",
      company: "HyperSend Outbound",
      recentPost: "Why 90% of automated LinkedIn cold messages get marked as spam immediately.",
      about: "Building next-generation sales tech for high-velocity teams in India & US.",
    },
    {
      name: "Deepika Rao",
      title: "VP of Enterprise Sales",
      company: "CloudCore Global",
      recentPost: "Scaling our B2B outbound team from 4 to 20 reps this quarter.",
      about: "15+ years enterprise pipeline development and sales enablement.",
    },
    {
      name: "Karthik Nair",
      title: "Head of Growth",
      company: "FinStack Payments",
      recentPost: "Evaluating tooling for sales reps to avoid getting domain burns.",
      about: "Ex-Razorpay, passionate about fintech growth engines.",
    },
  ];
  let demoLeadIndex = 0;

  // DOM Elements
  const timerBar = document.getElementById("timerBar");
  const timerStatus = document.getElementById("timerStatus");
  const approvedCountEl = document.getElementById("approvedCount");
  const prospectName = document.getElementById("prospectName");
  const prospectTitle = document.getElementById("prospectTitle");
  const prospectCompany = document.getElementById("prospectCompany");
  const icpScoreBadge = document.getElementById("icpScoreBadge");
  const signalsList = document.getElementById("signalsList");
  const draftMessageText = document.getElementById("draftMessageText");
  const charCount = document.getElementById("charCount");
  const approveBtn = document.getElementById("approveBtn");
  const skipBtn = document.getElementById("skipBtn");
  const regenerateBtn = document.getElementById("regenerateBtn");
  const toneButtons = document.querySelectorAll(".tone-btn");
  const statusNoticeText = document.getElementById("statusNoticeText");
  const loadDemoLeadBtn = document.getElementById("loadDemoLeadBtn");
  const settingsToggleBtn = document.getElementById("settingsToggleBtn");
  const settingsDrawer = document.getElementById("settingsDrawer");
  const apiEndpointInput = document.getElementById("apiEndpointInput");
  const icpCriteriaInput = document.getElementById("icpCriteriaInput");
  const saveSettingsBtn = document.getElementById("saveSettingsBtn");
  const creditBadge = document.getElementById("creditBadge");

  // Initialize
  function init() {
    loadSettings();
    setupEventListeners();
    detectAndLoadProfile();
  }

  // Load saved preferences
  function loadSettings() {
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(["apiBaseUrl", "icpCriteria", "approvedCount"], (res) => {
        if (res.apiBaseUrl) {
          apiBaseUrl = res.apiBaseUrl;
          apiEndpointInput.value = apiBaseUrl;
        }
        if (res.icpCriteria) {
          icpCriteria = res.icpCriteria;
          icpCriteriaInput.value = icpCriteria;
        }
        if (res.approvedCount) {
          approvedCount = res.approvedCount;
          approvedCountEl.innerText = approvedCount;
        }
      });
    }
  }

  // Event Listeners
  function setupEventListeners() {
    approveBtn.addEventListener("click", handleApprove);
    skipBtn.addEventListener("click", handleSkip);
    regenerateBtn.addEventListener("click", handleRegenerate);
    loadDemoLeadBtn.addEventListener("click", loadNextDemoLead);

    // Tone buttons
    toneButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        toneButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentTone = btn.dataset.tone;
        generateDraftForLead();
      });
    });

    // Character counter
    draftMessageText.addEventListener("input", () => {
      updateCharCounter();
      // If user starts editing manually, pause timer to let them craft
      pauseTimer();
    });

    // Settings drawer toggle
    settingsToggleBtn.addEventListener("click", () => {
      settingsDrawer.classList.toggle("hidden");
    });

    saveSettingsBtn.addEventListener("click", () => {
      apiBaseUrl = apiEndpointInput.value.trim() || "http://localhost:3000";
      icpCriteria = icpCriteriaInput.value.trim();
      if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
        chrome.storage.local.set({ apiBaseUrl, icpCriteria });
      }
      settingsDrawer.classList.add("hidden");
      statusNoticeText.innerText = "Settings updated!";
      setTimeout(() => (statusNoticeText.innerText = "Ready"), 2000);
    });

    // Keyboard Shortcuts (Hotkeys)
    document.addEventListener("keydown", (e) => {
      // Don't trigger if user is actively typing in a form input
      if (e.target.tagName === "INPUT" || (e.target.tagName === "TEXTAREA" && e.code !== "Space")) {
        return;
      }

      if (e.code === "Space" && e.target.tagName !== "TEXTAREA") {
        e.preventDefault();
        handleApprove();
      } else if (e.code === "Escape") {
        e.preventDefault();
        handleSkip();
      } else if (e.key === "r" || e.key === "R") {
        if (e.target.tagName !== "TEXTAREA") {
          e.preventDefault();
          handleRegenerate();
        }
      }
    });
  }

  // Detect active LinkedIn profile via background service worker
  function detectAndLoadProfile() {
    if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
      statusNoticeText.innerText = "Scanning active LinkedIn tab...";
      chrome.runtime.sendMessage({ type: "SCRAPE_ACTIVE_PROFILE" }, (response) => {
        if (response && response.isLinkedIn && response.prospect && response.prospect.name) {
          statusNoticeText.innerText = "✓ LinkedIn Profile Detected";
          currentLead = {
            name: response.prospect.name,
            title: response.prospect.headline || "Operator",
            company: response.prospect.company || "Independent",
            about: response.prospect.about || "",
            recentPost: response.prospect.recentPost || "",
          };
          renderLead();
        } else {
          statusNoticeText.innerText = "Not on LinkedIn. Showing interactive demo lead.";
          loadNextDemoLead();
        }
      });
    } else {
      loadNextDemoLead();
    }
  }

  function loadNextDemoLead() {
    currentLead = DEMO_LEADS[demoLeadIndex % DEMO_LEADS.length];
    demoLeadIndex++;
    statusNoticeText.innerText = "Showing Interactive Demo Lead";
    renderLead();
  }

  // Render lead data & trigger draft generation
  function renderLead() {
    if (!currentLead) return;

    prospectName.innerText = currentLead.name;
    prospectTitle.innerText = currentLead.title;
    prospectCompany.innerText = currentLead.company;

    generateDraftForLead();
  }

  // Call Next.js Hybrid AI API
  async function generateDraftForLead() {
    draftMessageText.value = "Mining signals with Gemini 2.5 Flash & drafting with GPT-4o-mini...";
    icpScoreBadge.innerText = "Analyzing...";
    icpScoreBadge.style.background = "rgba(14, 165, 233, 0.15)";
    icpScoreBadge.style.color = "#38bdf8";

    try {
      const response = await fetch(`${apiBaseUrl}/api/generate-draft`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prospectName: currentLead.name,
          prospectTitle: currentLead.title,
          company: currentLead.company,
          about: currentLead.about,
          recentPost: currentLead.recentPost,
          icpCriteria: icpCriteria,
          tone: currentTone,
          connectionNoteOnly: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }

      const data = await response.json();

      // Update ICP score
      const score = data.icpScore || 90;
      icpScoreBadge.innerText = `${score}% Match`;
      if (score >= 85) {
        icpScoreBadge.style.background = "rgba(16, 185, 129, 0.15)";
        icpScoreBadge.style.color = "#34d399";
      } else {
        icpScoreBadge.style.background = "rgba(245, 158, 11, 0.15)";
        icpScoreBadge.style.color = "#fbbf24";
      }

      // Update signals
      signalsList.innerHTML = "";
      const signals = data.keySignals || ["Strategic decision maker for sales outbound"];
      signals.forEach((sig) => {
        const li = document.createElement("li");
        li.innerText = sig;
        signalsList.appendChild(li);
      });

      // Update draft message
      draftMessageText.value = data.draftMessage || "";
      updateCharCounter();

      // Start the 3-second human review countdown!
      startTimer();
    } catch (err) {
      console.warn("Could not reach backend API, loading local smart draft:", err);
      fallbackLocalDraft();
    }
  }

  function fallbackLocalDraft() {
    const firstName = currentLead.name.split(" ")[0];
    const draft = `Hey ${firstName} — saw you're driving growth at ${currentLead.company}. Built RAMIQ with a 3s review queue to prospect 5x faster without LinkedIn account bans. Thought you'd appreciate it!`;
    draftMessageText.value = draft;
    icpScoreBadge.innerText = "94% Match";
    signalsList.innerHTML = `
      <li>Key executive at ${currentLead.company}</li>
      <li>Target profile for LinkedIn outbound acceleration</li>
    `;
    updateCharCounter();
    startTimer();
  }

  // 3-Second Timer Mechanism
  function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 3.0;
    isTimerRunning = true;
    updateTimerVisuals();

    timerInterval = setInterval(() => {
      timeLeft = parseFloat((timeLeft - 0.1).toFixed(1));
      if (timeLeft <= 0) {
        timeLeft = 0;
        clearInterval(timerInterval);
        isTimerRunning = false;
        // Hold on zero until user hits Space or clicks approve
      }
      updateTimerVisuals();
    }, 100);
  }

  function pauseTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    timerStatus.innerText = "Paused";
    timerStatus.style.color = "#f59e0b";
  }

  function updateTimerVisuals() {
    const pct = (timeLeft / 3.0) * 100;
    timerBar.style.width = `${pct}%`;

    timerStatus.innerText = `${timeLeft.toFixed(1)}s`;
    if (timeLeft > 1.5) {
      timerBar.style.background = "#10b981";
      timerStatus.style.color = "#10b981";
    } else if (timeLeft > 0.8) {
      timerBar.style.background = "#f59e0b";
      timerStatus.style.color = "#f59e0b";
    } else {
      timerBar.style.background = "#ef4444";
      timerStatus.style.color = "#ef4444";
    }
  }

  function updateCharCounter() {
    const len = draftMessageText.value.length;
    charCount.innerText = len;
    charCount.style.color = len > 300 ? "#ef4444" : "#94a3b8";
  }

  // Approve & Send Action
  function handleApprove() {
    pauseTimer();
    const noteText = draftMessageText.value.trim();

    // Copy to clipboard for instant use in LinkedIn connection modal
    navigator.clipboard.writeText(noteText);

    // Attempt human-assisted page connect click
    if (typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.sendMessage) {
      chrome.runtime.sendMessage({ type: "CLICK_CONNECT_BUTTON" }, (res) => {
        console.log("Connect trigger response:", res);
      });
    }

    approvedCount++;
    approvedCountEl.innerText = approvedCount;
    if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.local) {
      chrome.storage.local.set({ approvedCount });
    }

    statusNoticeText.innerText = `✓ Sent note for ${currentLead.name}!`;

    // Advance to next lead
    setTimeout(() => {
      loadNextDemoLead();
    }, 800);
  }

  function handleSkip() {
    pauseTimer();
    statusNoticeText.innerText = `Skipped ${currentLead.name}`;
    setTimeout(() => {
      loadNextDemoLead();
    }, 400);
  }

  function handleRegenerate() {
    pauseTimer();
    const tones = ["value_first", "witty", "direct"];
    const nextIndex = (tones.indexOf(currentTone) + 1) % tones.length;
    currentTone = tones[nextIndex];

    toneButtons.forEach((b) => {
      b.classList.toggle("active", b.dataset.tone === currentTone);
    });

    generateDraftForLead();
  }

  // Run on load
  document.addEventListener("DOMContentLoaded", init);
})();
