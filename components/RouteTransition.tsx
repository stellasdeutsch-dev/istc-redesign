"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Cross-fades page content on client-side navigation.
 *
 * Keying on the pathname remounts the subtree, which restarts the entrance
 * animations and the scroll reveals for the new page — otherwise a navigation
 * would land on content that had already finished animating elsewhere.
 */
export default function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} data-route-fade="">
      {children}
    </div>
  );
}
