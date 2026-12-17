import { afterEach, describe, expect, it, vi } from "vitest";

const loadDemo = async () => {
  vi.resetModules();
  return import("./demo");
};

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("demoLockMessage", () => {
  it("locks the demo user", async () => {
    vi.stubEnv("DEMO_USER_ID", "demo-id");
    const { demoLockMessage, DEMO_LOCKED_MESSAGE } = await loadDemo();
    expect(demoLockMessage("demo-id")).toBe(DEMO_LOCKED_MESSAGE);
  });

  it("does not lock other users", async () => {
    vi.stubEnv("DEMO_USER_ID", "demo-id");
    const { demoLockMessage } = await loadDemo();
    expect(demoLockMessage("someone-else")).toBeNull();
  });

  it("fails closed when DEMO_USER_ID is missing", async () => {
    vi.stubEnv("DEMO_USER_ID", "");
    const { demoLockMessage } = await loadDemo();
    expect(demoLockMessage("someone-else")).not.toBeNull();
  });
});
