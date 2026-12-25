"use client";

import { useEffect, useRef } from "react";
import "@fontsource-variable/archivo/wdth.css";
import "./typegrid/grid.css";
import "./typegrid/page.css";
import "./typegrid/art.css";
import "./typegrid/lettering.css";
import "./typegrid/paper.css";
import "./typegrid/swiss.css";
import "./typegrid/mark.css";

/** The Typegrid page: its markup, and the script that draws its canvases and moves its plates. */
export function TypegridPage({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const visit = new AbortController();
    import("./typegrid/mount").then(({ mount }) => {
      if (!visit.signal.aborted) mount({ root, signal: visit.signal });
    });
    return () => visit.abort();
  }, []);

  return <div ref={ref} className="typegrid" dangerouslySetInnerHTML={{ __html: html }} />;
}
