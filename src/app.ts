import express from "express";

import { payload, ruleLane, summary, terraformModules, threatPosture, verification } from "./services/botShieldService";
import {
  renderDocs,
  renderOverview,
  renderRuleLane,
  renderThreatPosture,
  renderVerification
} from "./services/render";

const app = express();
const port = Number(process.env.PORT ?? 5334);

app.get("/", (_req, res) => res.type("html").send(renderOverview()));
app.get("/rule-lane", (_req, res) => res.type("html").send(renderRuleLane()));
app.get("/threat-posture", (_req, res) => res.type("html").send(renderThreatPosture()));
app.get("/verification", (_req, res) => res.type("html").send(renderVerification()));
app.get("/docs", (_req, res) => res.type("html").send(renderDocs()));

app.get("/api/dashboard/summary", (_req, res) => res.json(summary()));
app.get("/api/rule-lane", (_req, res) => res.json(ruleLane()));
app.get("/api/threat-posture", (_req, res) => res.json(threatPosture()));
app.get("/api/terraform-modules", (_req, res) => res.json(terraformModules()));
app.get("/api/verification", (_req, res) => res.json(verification()));
app.get("/api/sample", (_req, res) => res.json(payload()));

if (require.main === module) {
  app.listen(port, "127.0.0.1", () => {
    console.log(`CF Bot Shield TF listening on http://127.0.0.1:${port}`);
  });
}

export default app;
