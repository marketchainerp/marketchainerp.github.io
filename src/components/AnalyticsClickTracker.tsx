"use client";

import { useEffect } from "react";
import type { CtaLocation } from "../lib/analytics";
import { trackEvent } from "../lib/analytics";

const ctaLocations: CtaLocation[] = ["hero", "navbar", "cta_section", "pricing", "pos_packages", "simulation"];
const platforms = ["windows", "macos", "linux"] as const;

/**
 * One delegated click listener, so server-rendered links can be tracked with
 * attributes instead of becoming client components:
 *   data-cta="hero"            → cta_click { cta_location, cta_target, cta_name? (data-cta-name) }
 *   data-download="windows"    → app_download { platform, cta_location }
 */
export default function AnalyticsClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[data-cta], a[data-download]");
      if (!(link instanceof HTMLAnchorElement)) return;

      const location = link.dataset.cta ?? "";
      const platform = link.dataset.download;

      if (platform) {
        if ((platforms as readonly string[]).includes(platform)) {
          trackEvent("app_download", {
            platform: platform as (typeof platforms)[number],
            cta_location: location || "unknown",
          });
        }
        return;
      }

      if ((ctaLocations as string[]).includes(location)) {
        const name = link.dataset.ctaName;
        trackEvent("cta_click", {
          cta_location: location as CtaLocation,
          cta_target: ctaTarget(link),
          ...(name && /^[a-z0-9_]+$/.test(name) ? { cta_name: name } : {}),
        });
      }
    }

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}

/** "signup", "signup_demo", "request_demo", "download", … from the link (never its query values beyond intent). */
function ctaTarget(link: HTMLAnchorElement): string {
  try {
    const url = new URL(link.href, window.location.href);
    const path = url.pathname.replace(/^\/km(?=\/|$)/, "").replace(/^\/|\/$/g, "") || "home";
    const target = path.replace(/[^a-z0-9]+/gi, "_").toLowerCase();
    if (target === "signup" && url.searchParams.get("experience") === "DEMO") return "signup_demo";
    return url.hash && target === "home" ? url.hash.slice(1).replace(/[^a-z0-9]+/gi, "_") : target;
  } catch {
    return "unknown";
  }
}
