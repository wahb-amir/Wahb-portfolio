"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

export function useClientTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Before mount: pretend it's light so server HTML === first client render
  const isDark = mounted ? resolvedTheme === "dark" : false;

  return {
    isDark,
    mounted,
    resolvedTheme: mounted ? resolvedTheme : "light",
    setTheme,
    toggleTheme: () => setTheme(isDark ? "light" : "dark"),
  };
}
