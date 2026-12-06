/**
 * Pause switch for public data intake (diagnostic, leads, advisor, booking, sign-in, analytics events).
 *
 * Set LEAD_INTAKE_ENABLED=false (exact value, trimmed, any case) to pause. Unset, empty, "true" or any
 * other value leaves intake working exactly as before, so shipping this code changes nothing live
 * until the variable is set. The variable is read when the code runs; pages that are built ahead of
 * time pick it up on the next deploy.
 */
export function isIntakePaused(value: string | undefined): boolean {
  return (value ?? "").trim().toLowerCase() === "false";
}

export function intakePaused(env: Record<string, string | undefined> = process.env): boolean {
  return isIntakePaused(env.LEAD_INTAKE_ENABLED);
}

/** The answer every intake route gives while paused. Call it first, before the body is read or anything is stored or sent. */
export function pausedResponse(): Response {
  return Response.json({ error: "paused" }, { status: 503 });
}
