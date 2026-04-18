const profiles = {
  "noisy-outage": {
    signals: [
      "Severity: P1",
      "Customer-facing outage confirmed",
      "Single domain: edge network",
      "Tier 1 has restart and rollback permissions"
    ],
    legacy: {
      route: "Escalate to Tier 2",
      reason: "Legacy policy escalates P1 and visible outage events immediately.",
      tier: "tier2"
    },
    updated: {
      route: "Remain at Tier 1 (monitor)",
      reason: "High urgency, but single-domain with sufficient Tier 1 privileges and quick recovery path.",
      tier: "tier1"
    }
  },
  "quiet-coupled": {
    signals: [
      "Severity: P3",
      "Low customer emotional intensity",
      "Domains involved: identity, storage, service mesh",
      "Root fix requires cross-system privileged actions"
    ],
    legacy: {
      route: "Remain at Tier 1",
      reason: "Not labeled severe and no visible outage pressure.",
      tier: "tier1"
    },
    updated: {
      route: "Escalate to Tier 2",
      reason: "Cross-domain coupling and access barrier indicate latent systemic risk.",
      tier: "tier2"
    }
  },
  "single-system": {
    signals: [
      "Severity: P2",
      "Moderate customer reports",
      "Single domain: logging pipeline",
      "Tier 1 can remediate via known runbook"
    ],
    legacy: {
      route: "Escalate to Tier 2",
      reason: "P2 with customer impact tends to trigger precautionary escalation.",
      tier: "tier2"
    },
    updated: {
      route: "Remain at Tier 1",
      reason: "Issue is bounded to one domain and can be solved with existing Tier 1 permissions.",
      tier: "tier1"
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".sim-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderProfile(button.dataset.profile);
    });
  });

  renderProfile("noisy-outage");
});

function renderProfile(profileKey) {
  const data = profiles[profileKey];
  if (!data) {
    return;
  }

  const signalList = document.getElementById("signalList");
  signalList.innerHTML = "";

  data.signals.forEach((signal) => {
    const li = document.createElement("li");
    li.textContent = signal;
    signalList.appendChild(li);
  });

  setRoute("legacyRoute", "legacyReason", data.legacy);
  setRoute("newRoute", "newReason", data.updated);
}

function setRoute(routeId, reasonId, routeData) {
  const route = document.getElementById(routeId);
  const reason = document.getElementById(reasonId);

  route.textContent = routeData.route;
  route.className = `route-pill ${routeData.tier}`;
  reason.textContent = routeData.reason;
}
