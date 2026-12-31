const DEFAULT_ENDPOINT = "/api/datasheet-ai";
const REQUEST_TIMEOUT_MS = 25000;

export async function askDatasheetAi({
  partNumber = "",
  question = "",
  history = [],
  bypassCache = false,
} = {}) {
  const endpoint = (
    import.meta.env.VITE_DATASHEET_AI_API_URL || DEFAULT_ENDPOINT
  ).trim();

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        partNumber: String(partNumber || "").trim(),
        question: String(question || "").trim(),
        history: Array.isArray(history) ? history : [],
        bypassCache: Boolean(bypassCache),
      }),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        status: res.status,
        code: data.code || "",
        error:
          data.error ||
          "Unable to get a response from the Gemini Datasheet Assistant right now.",
      };
    }

    return { ok: true, response: data };
  } catch (err) {
    if (err?.name === "AbortError") {
      return {
        ok: false,
        status: 504,
        code: "TIMEOUT",
        error: "Gemini request timed out. Please try again.",
      };
    }
    return {
      ok: false,
      status: 0,
      code: "NETWORK_ERROR",
      error: "Could not reach the Datasheet AI API endpoint.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
