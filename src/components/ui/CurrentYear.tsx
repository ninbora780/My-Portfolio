"use client";

import { useCallback, useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => new Date().getFullYear();

/** Renders the current year on the client so prerendered pages stay cacheable. */
export function CurrentYear({ fallback }: { fallback: number }) {
  const getServerSnapshot = useCallback(() => fallback, [fallback]);
  const year = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  return <>{year}</>;
}
