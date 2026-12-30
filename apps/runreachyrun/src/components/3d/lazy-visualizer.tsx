"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import type { ReachyVisualizer as Visualizer } from "./reachy-visualizer";

const Loaded = dynamic(() => import("./reachy-visualizer"), { ssr: false });

/** The 3D code is heavy, so it only loads once the robot is about to scroll into view. */
export function ReachyVisualizer(props: ComponentProps<typeof Visualizer>) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "100px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: props.height ?? "400px" }}>
      {near && <Loaded {...props} />}
    </div>
  );
}
