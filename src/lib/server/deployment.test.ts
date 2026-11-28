import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { studioDataBlocked } from "./deployment";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
});

describe("studio data stays on the production deployment", () => {
  it("allows production and non-Vercel runs; refuses preview and development unless isolated", () => {
    expect(studioDataBlocked({})).toBeNull();
    expect(studioDataBlocked({ VERCEL_ENV: "production" })).toBeNull();
    expect(studioDataBlocked({ VERCEL_ENV: "preview" })).toMatch(/only on the production deployment; this is a preview/);
    expect(studioDataBlocked({ VERCEL_ENV: "development" })).toMatch(/development deployment/);
    expect(studioDataBlocked({ VERCEL_ENV: "preview", STUDIO_DATABASE: "isolated" })).toBeNull();
    expect(studioDataBlocked({ VERCEL_ENV: "preview", STUDIO_DATABASE: "shared" })).not.toBeNull();
  });

  /** A preview configured like today's: the production database URL and a service key. */
  async function previewWithDatabase(vercelEnv: string, extra: Record<string, string> = {}) {
    vi.stubEnv("SUPABASE_URL", "https://example.invalid");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-key");
    vi.stubEnv("VERCEL_ENV", vercelEnv);
    for (const [k, v] of Object.entries(extra)) vi.stubEnv(k, v);
    const fetchMock = vi.fn(async () => new Response("[]", { status: 200, headers: { "Content-Type": "application/json" } }));
    vi.stubGlobal("fetch", fetchMock);
    return { fetchMock, store: await import("./store") };
  }

  it("on a preview, every studio read, write and function call is refused before any request is sent", async () => {
    const { fetchMock, store } = await previewWithDatabase("preview");
    expect(store.storageMode).toBe("supabase");
    await expect(store.select("li_actions", [])).rejects.toThrow(/only on the production deployment/);
    await expect(store.selectAll("li_audit_log", [])).rejects.toThrow(/production deployment/);
    await expect(store.insert("li_settings", { key: "publishing_enabled", value: true })).rejects.toThrow(/production deployment/);
    await expect(store.update("li_actions", [store.eq("id", "x")], { status: "approved" })).rejects.toThrow(/production deployment/);
    await expect(store.remove("li_access_sessions", [store.eq("id", "x")])).rejects.toThrow(/production deployment/);
    await expect(store.rpc("li_check_cron_secret", { token: "t" })).rejects.toThrow(/production deployment/);
    expect(fetchMock).not.toHaveBeenCalled();
    // The public website's own tables are untouched by this rule.
    await store.select("leads", []);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("production and an explicitly isolated preview database work as before", async () => {
    for (const [env, extra] of [["production", {}], ["preview", { STUDIO_DATABASE: "isolated" }]] as const) {
      const { fetchMock, store } = await previewWithDatabase(env, extra);
      await store.select("li_actions", []);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      vi.resetModules();
      vi.unstubAllGlobals();
    }
  });
});
