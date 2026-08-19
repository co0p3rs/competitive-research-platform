import express from "express";
import { JobRepository } from "./jobs.js";

export function createApp(repository = new JobRepository()) {
  const app = express();
  app.use(express.json({ limit: "32kb" }));

  app.get("/health", (_request, response) => response.json({ status: "ok" }));

  app.post("/api/jobs", (request, response) => {
    const seedUrls = request.body?.seedUrls;
    if (!Array.isArray(seedUrls) || seedUrls.length === 0 || !seedUrls.every(value => typeof value === "string")) {
      response.status(400).json({ error: "seedUrls must be a non-empty string array" });
      return;
    }
    const limit = Number(process.env.MAX_URLS_PER_JOB ?? 50);
    try {
      response.status(201).json(repository.create(seedUrls, limit));
    } catch {
      response.status(400).json({ error: "seedUrls contains an invalid URL" });
    }
  });

  app.get("/api/jobs/:id", (request, response) => {
    const job = repository.get(request.params.id);
    if (!job) {
      response.status(404).json({ error: "job not found" });
      return;
    }
    response.json(job);
  });

  return app;
}

if (process.env.NODE_ENV !== "test") {
  createApp().listen(Number(process.env.PORT ?? 8787));
}
