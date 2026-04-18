const workflowStates = {
  intake: {
    label: "Intake: Source review",
    message: "Raw data ingested. Waiting for journalist verification.",
    signalColor: "#2f7f6d"
  },
  revision: {
    label: "Revision: Bias detected",
    message: "Demographic concentration flagged. Editor and ethics review required.",
    signalColor: "#cf7f1f"
  },
  verified: {
    label: "Verified: Ready to publish",
    message: "All checkpoints passed. Story approved with disclosure notes.",
    signalColor: "#4f8f70"
  },
  error: {
    label: "Incident: Recovery mode",
    message: "High-risk ambiguity detected. Escalation is active until correction closes.",
    signalColor: "#a9232f"
  }
};

const stageTimelines = {
  intake: {
    active: ["intake"],
    completed: []
  },
  revision: {
    active: ["pattern"],
    completed: ["intake", "source-check"],
    flagged: ["bias"]
  },
  verified: {
    active: [],
    completed: ["intake", "source-check", "pattern", "bias", "approval"]
  },
  error: {
    active: ["bias"],
    completed: ["intake", "source-check", "pattern"],
    flagged: ["bias"]
  }
};

const logsByState = {
  intake: [
    { time: "09:00", tag: "DATA", severity: "info", text: "Sources ingested and parsed." },
    { time: "09:15", tag: "PII", severity: "warning", text: "47 personal identifiers flagged. Legal review queued." },
    { time: "--:--", tag: "VERIFY", severity: "pending", text: "Awaiting journalist source verification." }
  ],
  revision: [
    { time: "09:00", tag: "DATA", severity: "info", text: "Sources ingested and parsed." },
    { time: "09:15", tag: "PII", severity: "warning", text: "47 personal identifiers flagged. Legal review approved." },
    { time: "09:45", tag: "VERIFY", severity: "info", text: "Reporter validated source credibility." },
    { time: "10:20", tag: "BIAS", severity: "alert", text: "Ethics review flagged demographic concentration." },
    { time: "--:--", tag: "REVISE", severity: "pending", text: "Waiting for contextual framing update." }
  ],
  verified: [
    { time: "09:00", tag: "DATA", severity: "info", text: "Sources ingested and parsed." },
    { time: "09:15", tag: "PII", severity: "warning", text: "Identifiers handled and legal controls applied." },
    { time: "09:45", tag: "VERIFY", severity: "info", text: "Reporter approved source credibility." },
    { time: "10:20", tag: "BIAS", severity: "info", text: "Bias review closed with contextual evidence." },
    { time: "11:00", tag: "APPROVE", severity: "info", text: "Editor approved publication packet." },
    { time: "11:15", tag: "PUBLISH", severity: "info", text: "Story published with methodology note." }
  ],
  error: [
    { time: "09:00", tag: "DATA", severity: "info", text: "Sources ingested and parsed." },
    { time: "09:15", tag: "PII", severity: "warning", text: "Sensitive entities flagged for legal review." },
    { time: "09:45", tag: "VERIFY", severity: "info", text: "Reporter approved source credibility." },
    { time: "10:20", tag: "BIAS", severity: "alert", text: "Bias review detected demographic framing risk." },
    { time: "10:35", tag: "ERROR", severity: "alert", text: "Conflict between anomaly model and field context." },
    { time: "--:--", tag: "ESC", severity: "pending", text: "Escalated to editor, legal, and ethics reviewer." }
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  setupStateButtons();
  setupInteractions();
  updateWorkflow("intake");
});

function setupStateButtons() {
  const buttons = document.querySelectorAll(".pill-button");

  buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
      const nextState = event.currentTarget.dataset.workflowState;
      if (!nextState) {
        return;
      }

      buttons.forEach((item) => item.classList.remove("is-active"));
      event.currentTarget.classList.add("is-active");
      updateWorkflow(nextState);
    });
  });
}

function setupInteractions() {
  const toolButtons = document.querySelectorAll(".tool-button");
  toolButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      handleToolAction(event.currentTarget.dataset.action);
    });
  });

  const recoveryButtons = document.querySelectorAll(".recovery-button");
  recoveryButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      if (event.currentTarget.classList.contains("primary")) {
        selectStateButton("verified");
        updateWorkflow("verified");
      } else {
        showNotification(`${event.currentTarget.textContent} queued.`);
      }
    });
  });
}

function updateWorkflow(state) {
  updateSignal(state);
  updateStatus(state);
  updateStages(state);
  updateAuditLog(state);
  updateRecoveryCard(state);
}

function updateSignal(state) {
  const signal = document.getElementById("prismLens");
  const config = workflowStates[state] || workflowStates.intake;

  signal.style.setProperty("--signal-color", config.signalColor);
  signal.animate(
    [
      { transform: "scale(0.97)", opacity: 0.7 },
      { transform: "scale(1)", opacity: 1 }
    ],
    { duration: 260, easing: "ease-out" }
  );
}

function updateStatus(state) {
  const statusLabel = document.getElementById("statusLabel");
  const statusMessage = document.getElementById("statusMessage");
  const statusCard = document.getElementById("statusCard");
  const config = workflowStates[state] || workflowStates.intake;

  statusLabel.textContent = config.label;
  statusMessage.textContent = config.message;
  statusCard.style.borderLeftColor = config.signalColor;
}

function updateStages(state) {
  const stageItems = document.querySelectorAll(".stage-item");
  const timeline = stageTimelines[state] || stageTimelines.intake;

  stageItems.forEach((item) => {
    const stage = item.dataset.stage;
    const status = item.querySelector(".stage-status");
    item.classList.remove("active", "completed", "flagged");

    if (timeline.active && timeline.active.includes(stage)) {
      item.classList.add("active");
      status.textContent = "In progress";
    } else if (timeline.completed && timeline.completed.includes(stage)) {
      item.classList.add("completed");
      status.textContent = "Complete";
    } else if (timeline.flagged && timeline.flagged.includes(stage)) {
      item.classList.add("flagged");
      status.textContent = "Flagged";
    } else {
      status.textContent = "Pending";
    }
  });
}

function updateAuditLog(state) {
  const auditLog = document.querySelector(".audit-log");
  const rows = logsByState[state] || logsByState.intake;

  auditLog.innerHTML = "";
  rows.forEach((row) => {
    const entry = document.createElement("div");
    entry.className = "audit-entry";
    entry.dataset.severity = row.severity;
    entry.innerHTML = `
      <span class="entry-time">${row.time}</span>
      <span class="entry-tag">${row.tag}</span>
      <p>${row.text}</p>
    `;
    auditLog.appendChild(entry);
  });
}

function updateRecoveryCard(state) {
  const recoveryCard = document.getElementById("recoveryCard");
  recoveryCard.hidden = !(state === "error" || state === "revision");
}

function selectStateButton(state) {
  const buttons = document.querySelectorAll(".pill-button");
  buttons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.workflowState === state);
  });
}

function handleToolAction(action) {
  const notes = {
    flag: "Story flagged for revision. Reviewer notified.",
    note: "Editor note attached to the decision trail.",
    restart: "Analysis restarted and checkpoints reset."
  };
  showNotification(notes[action] || "Action completed.");
}

function showNotification(message) {
  const existing = document.querySelector(".notice-toast");
  if (existing) {
    existing.remove();
  }

  const toast = document.createElement("div");
  toast.className = "notice-toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.25s ease";
    window.setTimeout(() => toast.remove(), 260);
  }, 2500);
}
