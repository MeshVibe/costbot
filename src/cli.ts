#!/usr/bin/env node

import { Command } from "commander";

const program = new Command();

program
  .name("costbot")
  .description("API spend monitoring and anomaly detection")
  .version("0.1.0");

program
  .command("scan")
  .description("Pull latest usage data and update report")
  .action(() => {
    console.log("costbot scan: not yet implemented");
  });

program
  .command("status")
  .description("Show current spend summary")
  .action(() => {
    console.log("costbot status: not yet implemented");
  });

program
  .command("report")
  .description("Open the latest HTML report")
  .action(() => {
    console.log("costbot report: not yet implemented");
  });

program
  .command("trends")
  .description("Show spend trends over time")
  .action(() => {
    console.log("costbot trends: not yet implemented");
  });

program
  .command("init")
  .description("Install Claude Code skill")
  .action(() => {
    console.log("costbot init: not yet implemented");
  });

program.parse();
