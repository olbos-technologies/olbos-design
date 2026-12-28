/** Only a path on this site may follow a login, so a link can't send a host somewhere else. */
export function safeRedirect(value: string | null | undefined, fallback = "/dashboard") {
  if (!value || !value.startsWith("/")) return fallback;
  try {
    const url = new URL(value, "https://site.invalid");
    return url.origin === "https://site.invalid" ? url.pathname + url.search + url.hash : fallback;
  } catch {
    return fallback;
  }
}
