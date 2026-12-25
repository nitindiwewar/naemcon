import React from "react";

/**
 * Crisp metallic gold sweep bar triggered on every route change.
 */
export function PageTransition({ routeKey }) {
  return (
    <div
      key={routeKey}
      aria-hidden="true"
      className="no-print animate-route-sweep pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px] gold-rule-gradient shadow-[0_0_12px_rgba(201,167,74,0.55)]"
    />
  );
}
