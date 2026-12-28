export function titleCase(value: string) {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");
}

/** The zone if the browser or server knows it, otherwise UTC, so a bad value never breaks a page. */
export function safeTimeZone(timeZone?: string | null) {
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: timeZone || "UTC" }).resolvedOptions().timeZone;
  } catch {
    return "UTC";
  }
}

/**
 * An event's date where the event takes place. Without the time zone, a server running in UTC
 * prints the next day for an evening event in the United States.
 */
export function formatEventDate(
  startAt: string | Date,
  timeZone?: string | null,
  options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  },
) {
  return new Date(startAt).toLocaleDateString("en-US", { ...options, timeZone: safeTimeZone(timeZone) });
}

export function formatEventTime(startAt: string | Date, timeZone?: string | null) {
  return new Date(startAt).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: safeTimeZone(timeZone),
  });
}

export function formatDateRange(
  startAt: string | Date,
  endAt?: string | Date | null,
  timeZone?: string | null,
) {
  const opts: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: safeTimeZone(timeZone),
  };
  const startLabel = new Date(startAt).toLocaleString("en-US", opts);
  if (!endAt) return startLabel;
  return `${startLabel} – ${new Date(endAt).toLocaleString("en-US", opts)}`;
}

/** The value a <input type="datetime-local"> needs, in this device's own time. */
export function toLocalInputValue(date: Date) {
  if (Number.isNaN(date.getTime())) return "";
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}
