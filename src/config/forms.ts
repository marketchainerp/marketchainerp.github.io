/**
 * Form submission endpoints.
 *
 * The site is a static export (GitHub Pages), so forms post straight from the browser to an
 * external form endpoint (for example Formspree, a Google Apps Script web app, or your own API).
 * The endpoint must accept a JSON POST and allow cross-origin requests from the site.
 * These values are public: never put secrets in them. Rebuild after changing them.
 */

function httpsUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Receives `{ email, topic }` for "notify me" sign-ups (Community download, Pro License). */
export const notifyEndpoint = httpsUrl(process.env.NEXT_PUBLIC_MARKETCHAIN_NOTIFY_URL);

/** Receives `{ name, email, businessName, message }` guided demo requests. */
export const demoRequestEndpoint = httpsUrl(process.env.NEXT_PUBLIC_MARKETCHAIN_DEMO_REQUEST_URL);

export async function postForm(endpoint: string, payload: Record<string, string>, fallbackError: string) {
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new Error(fallbackError);
  }
  if (!response.ok) throw new Error(fallbackError);
}
