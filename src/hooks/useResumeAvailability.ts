"use client";

import { useEffect, useState } from "react";

/**
 * Verifies that a configured resume PDF path actually exists before enabling download.
 */
export function useResumeAvailability(href: string | null): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!href) {
      return;
    }

    let active = true;
    const controller = new AbortController();

    fetch(href, { method: "HEAD", signal: controller.signal })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get("content-type") ?? "";
        const isPdf =
          contentType.includes("application/pdf") || href.endsWith(".pdf");
        setAvailable(res.ok && isPdf);
      })
      .catch(() => {
        if (active) setAvailable(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [href]);

  return href ? available : false;
}
