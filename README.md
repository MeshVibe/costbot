# CostBot

API spend monitoring and anomaly detection for the MeshVibe ecosystem.

CostBot tracks Anthropic API usage, detects spend spikes, and produces a daily HTML cost report. It learns normal usage patterns over time and alerts when thresholds are exceeded.

## CLI Commands

```
costbot scan      Pull latest usage data and update report
costbot status    Show current spend summary
costbot report    Open the latest HTML report
costbot trends    Show spend trends over time
costbot init      Install Claude Code skill
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT
