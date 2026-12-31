import { useState, useEffect, useCallback, useRef } from "react";

const STATIC_PATHS = new Set([
  "/",
  "/products",
  "/applications",
  "/tools",
  "/manufacturers",
  "/datasheet-ai",
  "/admin",
  "/about",
  "/contact",
  "/request-quote",
]);

function normalizePath(pathname) {
  if (!pathname) return "/";
  const cleaned = pathname.replace(/\/+$/, "") || "/";
  return cleaned === "/index.html" ? "/" : cleaned;
}

function readLocation() {
  if (typeof window === "undefined") {
    return { path: "/", search: "", hash: "" };
  }
  return {
    path: normalizePath(window.location.pathname),
    search: window.location.search || "",
    hash: window.location.hash || "",
  };
}

function scrollToTopInstant() {
  if (typeof window === "undefined") return;
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, 0);
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function matchProductSlug(pathname) {
  const match = /^\/products\/([^/]+)$/.exec(pathname);
  return match ? decodeURIComponent(match[1]) : null;
}

export function useRouter() {
  const [location, setLocation] = useState(readLocation);
  const skipNextScrollRef = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const onPopState = () => {
      skipNextScrollRef.current = false;
      setLocation(readLocation());
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Scroll to top after each route change unless preserveScroll or an explicit hash anchor is present
  useEffect(() => {
    if (skipNextScrollRef.current) {
      skipNextScrollRef.current = false;
      return;
    }

    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }

    scrollToTopInstant();
    const rafId = window.requestAnimationFrame(() => {
      scrollToTopInstant();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [location.path, location.search, location.hash]);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === "undefined") return;
    const { replace = false, preserveScroll = false } = options;
    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextSearch = url.search || "";
    const nextHash = url.hash || "";
    const targetUrl = `${nextPath}${nextSearch}${nextHash}`;

    skipNextScrollRef.current = preserveScroll;

    if (replace) {
      window.history.replaceState({}, "", targetUrl);
    } else if (
      window.location.pathname !== nextPath ||
      window.location.search !== nextSearch ||
      window.location.hash !== nextHash
    ) {
      window.history.pushState({}, "", targetUrl);
    }

    setLocation({ path: nextPath, search: nextSearch, hash: nextHash });

    if (!preserveScroll && !nextHash) {
      scrollToTopInstant();
    }
  }, []);

  const productSlug = matchProductSlug(location.path);
  const isKnownRoute = STATIC_PATHS.has(location.path) || Boolean(productSlug);

  return {
    path: location.path,
    search: location.search,
    hash: location.hash,
    productSlug,
    isKnownRoute,
    navigate,
  };
}
