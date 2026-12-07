type Vital = {
  name: string;
  value: number;
  delta: number;
  rating: string;
  navigationType: string;
  navigationURL?: string;
};

/** Only aggregate metric fields and a query-free public route leave the page. */
export function vitalParameters(
  metric: Vital,
  location: { origin: string; pathname: string },
) {
  const privatePath = (path: string) =>
    /^\/(?:api|admin|auth|login|dashboard|internal)(?:\/|$)/.test(path) ||
    /^\/labs\/automation-architect\/studio\/?$/.test(path);
  // Native observers may finish an earlier public navigation after unmount.
  // The current private studio must remain free of marketing events as well.
  if (privatePath(location.pathname)) return null;
  if (!["LCP", "INP", "CLS", "FCP", "TTFB"].includes(metric.name)) return null;
  if (
    !Number.isFinite(metric.value) ||
    metric.value < 0 ||
    !Number.isFinite(metric.delta)
  )
    return null;
  if (!["good", "needs-improvement", "poor"].includes(metric.rating))
    return null;
  let url: URL;
  try {
    url = new URL(metric.navigationURL || location.pathname, location.origin);
  } catch {
    return null;
  }
  if (url.origin !== location.origin || privatePath(url.pathname)) return null;
  return {
    metric_name: metric.name,
    metric_value: Math.round(metric.value * 10000) / 10000,
    metric_delta: Math.round(metric.delta * 10000) / 10000,
    metric_rating: metric.rating,
    navigation_type: [
      "navigate",
      "reload",
      "prerender",
      "back-forward",
      "back-forward-cache",
      "restore",
      "soft-navigation",
    ].includes(metric.navigationType)
      ? metric.navigationType
      : "other",
    value: Math.round(metric.value * (metric.name === "CLS" ? 1000 : 1)),
    non_interaction: true,
    page_path: url.pathname,
    page_location: url.origin + url.pathname,
    page_referrer: "",
  };
}
