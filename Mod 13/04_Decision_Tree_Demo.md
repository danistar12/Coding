# Escalation Decision Tree (Demo Artifact)

```mermaid
flowchart TD
    A[Incoming Incident Ticket] --> B{P1 or active customer outage?}
    B -->|Yes| C[High-Priority Path]
    B -->|No| D[Standard Path]

    C --> E{Complexity-Access Check}
    D --> E

    E -->|Spans >2 domains| F[Escalate to Tier 2]
    E -->|Needs privileged cross-system action| F
    E -->|Neither condition| G[Keep at Tier 1]

    G --> H{Resolved within threshold?}
    H -->|Yes| I[Close + Learning Tag]
    H -->|No| J[Re-evaluate Complexity]
    J --> F

    F --> K[Tier 2 Owns Remediation]
    K --> L[Postmortem Labels: quiet-and-coupled or urgent-and-shallow]
    L --> M[Weekly Threshold Review]
```

## Rule Summary
- Escalate based on **complexity + access constraints**, not customer tone alone.
- Keep severity labels, but treat them as one input, not the only trigger.
- Review edge cases weekly to calibrate AI thresholds.
