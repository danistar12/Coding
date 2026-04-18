# Adult Income Fairness Audit

Files:
- `audit_adult.py`: Python script to run the audit and generate outputs in `outputs/`.
- `requirements.txt`: Python dependencies.
- `outputs/`: generated CSVs and PNG charts after running the script.

Quick start (Windows / cross-platform):

1. Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

2. Run the audit:

```powershell
python audit_adult.py
```

3. Outputs (CSV + PNG) will appear in the `outputs/` directory.

Notes:
- The script downloads the UCI Adult dataset (via `fetch_openml` or direct UCI URL) and trains
  a simple `LogisticRegression` (excluding protected attributes) to estimate error parity.
- Produced artifacts: `summary_metrics.csv`, `metrics_sex.csv`, `metrics_race.csv`,
  `errors_sex.csv`, `errors_race.csv`, and PNG charts.
