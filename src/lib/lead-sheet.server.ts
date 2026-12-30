export interface LeadSheetPayload {
  tab: string;
  entry_id: string;
  fields: Record<string, string>;
}

type RuntimeGlobals = {
  Netlify?: { env?: { get?: (name: string) => string | undefined } };
  Deno?: { env?: { get?: (name: string) => string | undefined } };
};

const QUOTE_PAIRS = [
  ['"', '"'],
  ["'", "'"],
  ["“", "”"],
  ["‘", "’"],
] as const;

function stripOneQuotePair(v: string) {
  for (const [o, c] of QUOTE_PAIRS) {
    if (v.length >= o.length + c.length && v.startsWith(o) && v.endsWith(c)) {
      return v.slice(o.length, v.length - c.length);
    }
  }
  return v;
}

function cleanValue(v: string | undefined) {
  if (v === undefined) return undefined;
  return stripOneQuotePair(v.trim()).trim() || undefined;
}

function readLeadSheetValue() {
  const p = cleanValue(typeof process === "undefined" ? undefined : process.env["LEAD_SHEET_URL"]);
  if (p) return p;
  const g = globalThis as RuntimeGlobals;
  return (
    cleanValue(g.Netlify?.env?.get?.("LEAD_SHEET_URL")) ??
    cleanValue(g.Deno?.env?.get?.("LEAD_SHEET_URL"))
  );
}

export function readLeadSheetUrl() {
  const v = readLeadSheetValue();
  return v?.startsWith("https://script.google.com/") ? v : undefined;
}

/** Returns true only when the sheet answered ok:true. Never throws. */
export async function sendToLeadSheet(payload: LeadSheetPayload): Promise<boolean> {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    const url = readLeadSheetUrl();
    if (!url) return false;
    const controller = new AbortController();
    timeout = setTimeout(() => controller.abort(), 6_000);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error(`Lead sheet delivery failed: HTTP ${res.status}`);
      return false;
    }
    const body = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!body?.ok) {
      console.error("Lead sheet delivery failed: not ok");
      return false;
    }
    return true;
  } catch (e) {
    console.error(
      `Lead sheet delivery failed: ${e instanceof Error && e.name === "AbortError" ? "timeout" : "request_failed"}`,
    );
    return false;
  } finally {
    if (timeout) clearTimeout(timeout);
  }
}
