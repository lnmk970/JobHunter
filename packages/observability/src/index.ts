export function createCorrelationId(prefix = "req"): string {
  return `${prefix}_${crypto.randomUUID()}`;
}

export function redactPersonalData(value: string): string {
  return value.replace(
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
    "[redacted-email]",
  );
}
