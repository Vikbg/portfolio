"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { canUseHoverMotion } from "@/lib/motion";

type MagneticProps = React.PropsWithChildren<{
  className?: string;
  strength?: number;
}>;

const Magnetic: React.FC<MagneticProps> = ({ children, className, strength = 10 }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const reset = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.45, ease: "power3.out" });
  };

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || !canUseHoverMotion()) return;

    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    gsap.to(node, {
      x: (x / rect.width) * strength,
      y: (y / rect.height) * strength,
      duration: 0.3,
      ease: "power3.out",
    });
  };

  return (
    <div ref={ref} className={className} onMouseMove={handleMove} onMouseLeave={reset}>
      {children}
    </div>
  );
};

export default Magnetic;
