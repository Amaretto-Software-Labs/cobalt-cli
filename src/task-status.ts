const terminalTaskStatuses = new Set([
  "ready",
  "cancelled",
  "deletion_failed",
  "error",
  "expiration_cleanup_required",
  "expired",
  "deleted",
]);

export function isTerminalTaskStatus(status: string): boolean {
  return terminalTaskStatuses.has(status);
}

export function cancellationFeedback(result: {
  status: string;
  partialChangesMayRemain: boolean;
}) {
  if (result.status === "not_running")
    return { message: "No prompt was running." };
  return {
    message:
      result.status === "canceled"
        ? "Prompt cancelled."
        : "Cancellation requested.",
    warning: result.partialChangesMayRemain
      ? "Changes already made by the prompt may remain."
      : undefined,
  };
}
