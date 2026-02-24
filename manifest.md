---
name: costbot
description: API spend monitoring and anomaly detection
cli: costbot
data_dir: ~/costbot
version: 0.1.0
reports:
  - name: Cost Report
    path: ~/costbot/costs.html
health_check: costbot status
depends_on:
  - vault
  - notify
notify_on:
  - event: spend_spike
    priority: high
  - event: daily_report
    priority: low
---

CostBot pulls usage data from the Anthropic API, tracks daily and weekly spend broken down by model, detects anomalies and sudden spikes, and produces an HTML cost dashboard. It learns normal usage patterns over time and alerts via Notify when thresholds are exceeded.
