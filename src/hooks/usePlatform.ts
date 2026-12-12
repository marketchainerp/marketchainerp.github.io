"use client";

import { useEffect, useState } from "react";
import type { DetectedPlatform } from "../config/downloads";

type NavigatorWithUAData = Navigator & {
  userAgentData?: { platform?: string; mobile?: boolean };
};

export function detectPlatform(nav: NavigatorWithUAData): DetectedPlatform {
  const ua = nav.userAgent || "";
  if (nav.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(ua)) return "MOBILE";
  // iPadOS reports itself as a Mac; touch support gives it away.
  if (/Macintosh/i.test(ua) && nav.maxTouchPoints > 1) return "MOBILE";

  const platform = (nav.userAgentData?.platform || nav.platform || ua).toLowerCase();
  if (/cros/.test(platform) || /CrOS/.test(ua)) return "UNKNOWN";
  if (platform.includes("win")) return "WINDOWS";
  if (platform.includes("mac")) return "MACOS";
  if (platform.includes("linux") || platform.includes("x11")) return "LINUX";
  return "UNKNOWN";
}

/** Visitor's operating system. `null` until detected in the browser (first render / SSR). */
export function usePlatform() {
  const [platform, setPlatform] = useState<DetectedPlatform | null>(null);
  useEffect(() => {
    setPlatform(detectPlatform(navigator));
  }, []);
  return platform;
}
