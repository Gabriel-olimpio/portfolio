"use client";
import { useEffect } from "react";
export function RestaurarFoco() {
  useEffect(() => {
    if (!location.hash) return;
    const link = document.getElementById(location.hash.slice(1));
    if (link instanceof HTMLAnchorElement) link.focus({ preventScroll: true });
  }, []);
  return null;
}
