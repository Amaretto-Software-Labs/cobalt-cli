import { describe, expect, it } from "vitest";
import { cancellationFeedback, isTerminalTaskStatus } from "./task-status.js";

describe("terminal task statuses", () => {
  it.each([
    "ready",
    "cancelled",
    "deletion_failed",
    "error",
    "expiration_cleanup_required",
    "expired",
    "deleted",
  ])("treats %s as terminal for command and interactive follow", (status) => {
    expect(isTerminalTaskStatus(status)).toBe(true);
  });

  it.each([
    "provisioning",
    "running",
    "unavailable",
    "snapshotting",
    "deleting",
    "expiring",
  ])("continues following %s", (status) => {
    expect(isTerminalTaskStatus(status)).toBe(false);
  });
});

describe("prompt cancellation feedback", () => {
  it("distinguishes a stopped prompt, a request and an idle task", () => {
    const feedback = (status: string) =>
      cancellationFeedback({ status, partialChangesMayRemain: true });
    expect(feedback("canceled").message).toBe("Prompt cancelled.");
    expect(feedback("accepted").message).toBe("Cancellation requested.");
    expect(feedback("not_running")).toEqual({
      message: "No prompt was running.",
    });
    expect(
      cancellationFeedback({
        status: "canceled",
        partialChangesMayRemain: false,
      }).warning,
    ).toBeUndefined();
  });
});
