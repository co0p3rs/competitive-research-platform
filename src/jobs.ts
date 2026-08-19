import { randomUUID } from "node:crypto";
import { uniqueUrls } from "./url.js";

export type Job = {
  id: string;
  status: "queued" | "completed";
  urls: string[];
  createdAt: string;
};

export class JobRepository {
  private readonly jobs = new Map<string, Job>();

  create(seedUrls: string[], limit: number): Job {
    const job: Job = {
      id: randomUUID(),
      status: "queued",
      urls: uniqueUrls(seedUrls, limit),
      createdAt: new Date().toISOString()
    };
    this.jobs.set(job.id, job);
    return job;
  }

  get(id: string): Job | undefined {
    return this.jobs.get(id);
  }
}
