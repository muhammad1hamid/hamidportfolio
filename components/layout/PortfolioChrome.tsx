"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { preload } from "react-dom";

export function MainFontPreload() {
  preload("/fonts/manrope-latin-wght-normal.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  return null;
}

export function isPrivateStudio(pathname: string) {
  return /^\/labs\/automation-architect\/studio\/?$/.test(pathname);
}

/** The local planning workspace has native input/scroll behavior and no trackers. */
export function PortfolioChrome({
  children,
  header,
  footer,
}: {
  children: ReactNode;
  header: ReactNode;
  footer: ReactNode;
}) {
  const pathname = usePathname();
  if (isPrivateStudio(pathname)) return children;
  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}

export function PublicAnalyticsScript() {
  const pathname = usePathname();
  if (isPrivateStudio(pathname)) return null;
  return (
    <script
      src="https://analytics.ahrefs.com/analytics.js"
      data-key="L1aEAAdlomx6G0yGbFaaUA"
      async
    />
  );
}
