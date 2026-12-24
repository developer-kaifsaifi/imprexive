
"use client";

import { motion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

const DefaultCursor = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="31"
    viewBox="0 0 50 54"
    fill="none"
    style={{ display: "block" }}
  >
    <path
      d="M42.6817 41.1495L27.5103 6.79925C26.7269 5.02557 24.2082 5.02558 23.3927 6.79925L7.59814 41.1495C6.75833 42.9759 8.52712 44.8902 10.4125 44.1954L24.3757 39.0496C24.8829 38.8627 25.4385 38.8627 25.9422 39.0496L39.8121 44.1954C41.6849 44.8902 43.4884 42.9759 42.6817 41.1495Z"
      fill="#7334E4"
      stroke="white"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export default function SmoothCursor({
  cursor = <DefaultCursor />,
}) {
  const mouseX = useSpring(0, {
    stiffness: 900,
    damping: 55,
    mass: 0.2,
    restDelta: 0.001,
  });

  const mouseY = useSpring(0, {
    stiffness: 900,
    damping: 55,
    mass: 0.2,
    restDelta: 0.001,
  });

  const rotation = useSpring(0, {
    stiffness: 350,
    damping: 45,
    mass: 0.3,
  });

  const scale = useSpring(1, {
    stiffness: 500,
    damping: 30,
  });

  const latestPosition = useRef({ x: 0, y: 0 });
  const previousPosition = useRef({ x: 0, y: 0 });
  const frameRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const updateCursor = () => {
      const { x, y } = latestPosition.current;

      mouseX.set(x);
      mouseY.set(y);

      const dx = x - previousPosition.current.x;
      const dy = y - previousPosition.current.y;

      if (dx !== 0 || dy !== 0) {
        const angle =
          Math.atan2(dy, dx) * (180 / Math.PI) + 90;

        rotation.set(angle);
        scale.set(0.94);

        clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
          scale.set(1);
        }, 120);
      }

      previousPosition.current = { x, y };
      frameRef.current = null;
    };

    const handleMouseMove = (e) => {
      latestPosition.current = {
        x: e.clientX,
        y: e.clientY,
      };

      if (frameRef.current === null) {
        frameRef.current = requestAnimationFrame(updateCursor);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);

      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }

      clearTimeout(timeoutRef.current);
    };
  }, [mouseX, mouseY, rotation, scale]);

  return (
    <motion.div
      style={{
        position: "fixed",
        left: mouseX,
        top: mouseY,
        translateX: "-50%",
        translateY: "-50%",
        rotate: rotation,
        scale,
        zIndex: 999999,
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      {cursor}
    </motion.div>
  );
}
