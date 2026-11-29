import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/server/store", async (orig) => ({ ...(await orig<typeof import("@/lib/server/store")>()), insert: vi.fn(async () => ({})), updateById: vi.fn(async () => ({})) }));

import { insert } from "@/lib/server/store";
import { intakePaused, isIntakePaused, pausedResponse } from "./intake";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("LEAD_INTAKE_ENABLED parsing", () => {
  it("pauses only on the exact value false (trimmed, any case)", () => {
    for (const v of ["false", "FALSE", "False", " false ", "\tfalse\n"]) expect(isIntakePaused(v)).toBe(true);
  });
  it("leaves intake working for unset, empty and every other value", () => {
    for (const v of [undefined, "", " ", "true", "TRUE", "0", "no", "off", "paused", "falsey", "false false", "1"]) expect(isIntakePaused(v)).toBe(false);
  });
  it("reads the environment at call time", () => {
    expect(intakePaused({})).toBe(false);
    expect(intakePaused({ LEAD_INTAKE_ENABLED: "false" })).toBe(true);
    vi.stubEnv("LEAD_INTAKE_ENABLED", "false");
    expect(intakePaused()).toBe(true);
  });
});

describe("paused response", () => {
  it("is a 503 with the body {error:'paused'}", async () => {
    const res = pausedResponse();
    expect(res.status).toBe(503);
    expect(await res.json()).toEqual({ error: "paused" });
  });
});

const ROUTES: [string, string][] = [
  ["diagnostic", "@/app/api/diagnostic/route"],
  ["leads", "@/app/api/leads/route"],
  ["advisor", "@/app/api/advisor/route"],
  ["booking", "@/app/api/booking/route"],
  ["auth/request", "@/app/api/auth/request/route"],
  ["events", "@/app/api/events/route"],
];

function post(path: string) {
  return new Request(`https://example.test/api/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "a@example.com", answers: {}, lead: { name: "A" } }),
  });
}

describe("intake routes while paused", () => {
  for (const [path, mod] of ROUTES) {
    it(`/api/${path} answers 503 {error:'paused'} without reading the body or storing anything`, async () => {
      vi.stubEnv("LEAD_INTAKE_ENABLED", "false");
      const { POST } = await import(/* @vite-ignore */ mod);
      const req = post(path);
      const res: Response = await POST(req);
      expect(res.status).toBe(503);
      expect(await res.json()).toEqual({ error: "paused" });
      expect(req.bodyUsed).toBe(false);
      expect(insert).not.toHaveBeenCalled();
    });
  }
});

describe("intake routes when not paused", () => {
  for (const value of [undefined, "true", "nope"]) {
    it(`/api/events and /api/diagnostic behave as before when LEAD_INTAKE_ENABLED is ${JSON.stringify(value)}`, async () => {
      if (value !== undefined) vi.stubEnv("LEAD_INTAKE_ENABLED", value);
      const bad = () => new Request("https://example.test/api/x", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      const events = await import("@/app/api/events/route");
      expect((await events.POST(bad())).status).toBe(400);
      const diagnostic = await import("@/app/api/diagnostic/route");
      const res = await diagnostic.POST(bad());
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "Invalid request." });
    });
  }
});

describe("sitemap and robots", () => {
  it("drop the intake pages only while paused", async () => {
    const sitemap = (await import("@/app/sitemap")).default;
    const robots = (await import("@/app/robots")).default;
    const urls = (v: ReturnType<typeof sitemap>) => v.map((e) => new URL(e.url).pathname);
    const open = urls(sitemap());
    for (const p of ["/diagnostic", "/advisor", "/contact", "/privacy"]) expect(open).toContain(p);
    const disallowOpen = (robots().rules as { disallow: string[] }).disallow;
    expect(disallowOpen).not.toContain("/diagnostic");

    vi.stubEnv("LEAD_INTAKE_ENABLED", "false");
    const paused = urls(sitemap());
    for (const p of ["/diagnostic", "/advisor", "/contact", "/privacy"]) expect(paused).not.toContain(p);
    expect(paused).toContain("/");
    expect(paused).toContain("/ar");
    const disallowPaused = (robots().rules as { disallow: string[] }).disallow;
    for (const p of ["/diagnostic", "/contact", "/advisor", "/login", "/signup"]) expect(disallowPaused).toContain(p);
  });
});
