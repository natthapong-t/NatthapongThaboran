"use client";

import { track } from "@vercel/analytics";
import { sendGAEvent } from "@next/third-parties/google";

export function trackEvent(
  eventName: string,
  properties?: Record<string, string | number | boolean | null>
) {
  try {
    track(eventName, properties);
  } catch {}

  try {
    sendGAEvent("event", eventName, properties ?? {});
  } catch {}
}
