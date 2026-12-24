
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
  });

  const mouseY = useSpring(0, {
    stiffness: 900,
    damping: 55,
    mass: 0.2,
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
  const isHovering = useRef(false);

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
        if (!isHovering.current) {
          const angle =
            Math.atan2(dy, dx) * (180 / Math.PI) + 90;

          rotation.set(angle);
          scale.set(0.94);

          clearTimeout(timeoutRef.current);

          timeoutRef.current = setTimeout(() => {
            if (!isHovering.current) {
              scale.set(1);
            }
          }, 120);
        }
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

    const handleMouseOver = (e) => {
      const target = e.target.closest(
        "a, button, input, textarea, select, [role='button'], .link"
      );

      const hovering = !!target;

      if (hovering === isHovering.current) return;

      isHovering.current = hovering;

      if (hovering) {
        // Normal mouse pointer diagonal position
        rotation.set(-45);
        scale.set(1.12);
      } else {
        scale.set(1);
      }
    };

    const handleMouseDown = () => {
      scale.set(0.88);
    };

    const handleMouseUp = () => {
      scale.set(isHovering.current ? 1.12 : 1);
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      scale.set(1);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);

      document.removeEventListener("mouseleave", handleMouseLeave);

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
