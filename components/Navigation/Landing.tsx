"use client";

import { useLayoutEffect, useRef } from "react";
import "./Landing.css";
import { watchLanding } from "./landing-run";

/** Шар «приземлення» лисички в `<header>`: видно, лише поки на `<html>` є `data-fox-landing`. */
export function LandingLayer() {
  const layerRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => (layerRef.current ? watchLanding(layerRef.current) : undefined), []);

  return <div ref={layerRef} aria-hidden="true" className="fox-landing" />;
}
