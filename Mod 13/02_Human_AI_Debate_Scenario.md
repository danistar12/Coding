# Step 2: Human-AI Debate Simulation

## Critical Question
When should a data center incident be escalated to Tier 2?

## Expert Baseline Reasoning
The incident manager uses a legacy heuristic:
- Escalate all P1 incidents
- Escalate any customer-visible outage
- Escalate tickets with repeated high-visibility pressure

The logic is speed under stress: urgent-looking incidents get senior attention first.

## AI Counter-Analysis
After analyzing 16 months of incidents, postmortems, and remediation logs, the AI identifies a counter-pattern:
- 38% of incidents escalated by the old rule were resolved by Tier 1 within 30 minutes.
- A cluster tagged as "minor latency" or "intermittent packet loss" had:
  - Longer average resolution times
  - Higher cumulative SLA breach risk
  - Larger delayed blast radius due to dependency propagation

AI challenge:
"Are we escalating immediate noise, or latent systemic risk?"

## Human-AI Exchange
**Specialist:** "If dashboards are red and customers are loud, we escalate."

**AI:** "Sentiment and alert color correlate with urgency, but not consistently with remediation complexity. Low-drama incidents often span network, identity, and storage services where Tier 1 lacks privileges to execute root fixes."

**Specialist (reframing):** "We escalate what looks critical, but the real danger is quiet and coupled."

## Tacit Knowledge Surfaced
The true expert logic was never just severity labels; it was complexity plus access barriers.

## Workflow Update
Escalation decision tree now includes a **complexity-access check**:
- Route to Tier 2 if incident spans >2 infrastructure domains, OR
- Route to Tier 2 if required remediation needs privileged cross-system actions unavailable to Tier 1

AI now auto-flags these "quiet-and-coupled" incidents. Incident managers review edge cases weekly and tune thresholds based on new outcomes.
