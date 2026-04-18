# Step 1: Domain Selection

## Chosen Domain
**IT Operations (Data Center Incident Prioritization and Escalation)**

## Why this Domain
Data center teams make high-impact decisions under uncertainty: what to escalate immediately, what to monitor, and what to resolve at Tier 1. These decisions combine telemetry, customer impact, and operational constraints (permissions, cross-team dependencies, and on-call availability).

## Expert Task
A senior incident manager must decide whether a ticket should stay with Tier 1 operations or be escalated to Tier 2/platform engineering.

## Typical Rule of Thumb
Escalate quickly when:
- Alert severity is P1
- Customer-facing outage is reported
- Repeated executive escalation appears in the ticket thread

This rule is practical and fast, but it may overweight visible urgency and underweight hidden technical complexity.
