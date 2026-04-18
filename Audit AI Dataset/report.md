
# Fairness Audit — UCI Adult Income Dataset

**Fit for Purpose**: The Adult Income dataset predicts whether an individual's income exceeds $50K/year. For simple decision contexts (e.g., pre-screening or prototype lending models in the U.S.), it is suitable to demonstrate representation and outcome disparities by `sex` and `race`. Caveats: the data are older and not a perfect reflection of current populations; small-N race categories lead to higher variance.

**What I computed**:
- Group counts and percentages for `sex` and `race`.
- Selection (positive outcome) rates per group and Disparate Impact (DI) relative to the largest group.
- A baseline `LogisticRegression` (trained excluding protected attributes) to estimate group-wise FPR and TPR on a held-out test set; reported equalized-odds gaps as |FPR_A − FPR_B| and |TPR_A − TPR_B|.

Run the script (`python audit_adult.py`) to reproduce the artifacts in `outputs/`.

**Key artifacts produced**:
- [summary_metrics.csv](outputs/summary_metrics.csv#L1) — summary counts, %, selection rates, DI.
- [metrics_sex.csv](outputs/metrics_sex.csv#L1), [metrics_race.csv](outputs/metrics_race.csv#L1) — per-attribute breakdowns.
- [errors_sex.csv](outputs/errors_sex.csv#L1), [errors_race.csv](outputs/errors_race.csv#L1) — FPR/TPR per group from the baseline classifier.
- Charts: [distribution_protected.png](outputs/distribution_protected.png), [selection_rates_sex.png](outputs/selection_rates_sex.png), [selection_rates_race.png](outputs/selection_rates_race.png), [error_rates_sex.png](outputs/error_rates_sex.png), [error_rates_race.png](outputs/error_rates_race.png).

**Concrete results (from this run)**:

- **Representation & selection**:
  - **Sex**: Male — 30,527 records (67.50%), selection rate ≈ 31.25%; Female — 14,695 records (32.50%), selection rate ≈ 11.36% (DI for Female ≈ 0.36).
  - **Race**: White — 38,903 records (86.03%), selection rate ≈ 26.24% (reference). Black — 4,228 (9.35%), selection ≈ 12.63% (DI ≈ 0.48). Asian-Pac-Islander — 1,303 (2.88%), selection ≈ 28.32% (DI ≈ 1.08). See [summary_metrics.csv](outputs/summary_metrics.csv#L1).

Insert: Distribution by protected attributes

![Distribution by sex & race](outputs/distribution_protected.png)

**Interpretation**:
- Females are underrepresented and have a substantially lower selection rate (DI ≈ 0.36) — this is a strong adverse-impact signal under the 80% rule. White respondents form the large majority and have higher selection rates; some smaller race groups show high variance (small n).

Insert: Selection rates and DI by sex

![Selection rates by sex](outputs/selection_rates_sex.png)

Insert: Selection rates and DI by race

![Selection rates by race](outputs/selection_rates_race.png)

- **Error parity (baseline classifier)**:
  - Sex: Male (FPR ≈ 10.23%, TPR ≈ 58.38%), Female (FPR ≈ 2.74%, TPR ≈ 48.39%) → equalized-odds gaps ≈ |FPR| 7.5 pp, |TPR| 10.0 pp. See [errors_sex.csv](outputs/errors_sex.csv#L1).
  - Race: notable differences — e.g., Asian-Pac-Islander shows TPR ≈ 70.87% but also a higher FPR ≈ 15.92%; Black shows lower TPR (≈46.51%) and lower FPR (≈3.57%). See [errors_race.csv](outputs/errors_race.csv#L1).

Insert: Error-rate comparison charts

![Error rates by sex](outputs/error_rates_sex.png)

![Error rates by race](outputs/error_rates_race.png)

**Concise recommendations**:
- Pre-process: reweighting or targeted oversampling for underrepresented groups.
- In-process: fairness-constrained objectives (e.g., minimize accuracy loss subject to parity constraints).
- Post-process: calibrated thresholds or equalized-odds post-processing (trade-off: accuracy and legal considerations).
- HITL & governance: manual review workflows for flagged decisions, regular audits, logging per-group metrics, and an escalation playbook.

**Governance artifacts to attach to the audit packet**:
- Model spec, Bias risk assessment, Audit log template, Mitigation playbook.
