"use client";

import { useEffect, useMemo, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { trackEvent, trackPageView } from "@/lib/analytics";

const SCROLL_THRESHOLDS = [25, 50, 75, 90] as const;

export function AnalyticsTrackers() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const firedScroll = useRef<Set<number>>(new Set());

  const path = useMemo(() => {
    const qs = searchParams?.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }, [pathname, searchParams]);

  // Page views
  useEffect(() => {
    trackPageView(path);
    trackEvent({
      eventName: "page_view",
      category: "navigation",
      label: path,
    });
  }, [path]);

  // Scroll depth
  useEffect(() => {
    firedScroll.current = new Set();

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      for (const threshold of SCROLL_THRESHOLDS) {
        if (progress >= threshold && !firedScroll.current.has(threshold)) {
          firedScroll.current.add(threshold);
          trackEvent({
            eventName: "scroll_depth",
            category: "engagement",
            label: `${threshold}%`,
            value: threshold,
            metadata: {
              path,
            },
          });
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  // Section view (IntersectionObserver)
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-analytics-section]")
    );

    const seen = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const section = el.dataset.analyticsSection;
          if (!section) continue;
          if (seen.has(section)) continue;

          seen.add(section);
          trackEvent({
            eventName: "section_view",
            category: "engagement",
            label: section,
            metadata: {
              path,
            },
          });
        }
      },
      {
        root: null,
        threshold: 0.35,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [path]);

  return null;
}
