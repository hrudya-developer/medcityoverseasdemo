"use client";

import { useEffect, useRef, useState } from "react";

const formatCount = (value) =>
  new Intl.NumberFormat("en-IN").format(value);

export default function QuickAnswerCount({ value, suffix = "" }) {
  const countRef = useRef(null);
  const [count, setCount] = useState(value);
  const formattedValue = formatCount(value);

  useEffect(() => {
    const element = countRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animationFrame = null;
    let startTime = null;

    const startCount = () => {
      setCount(0);

      const animate = (time) => {
        if (startTime === null) startTime = time;

        const progress = Math.min((time - startTime) / 1400, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setCount(Math.round(value * easedProgress));

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate);
        }
      };

      animationFrame = window.requestAnimationFrame(animate);
    };

    if (!("IntersectionObserver" in window)) {
      startCount();
    } else {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();
        startCount();
      }, { threshold: 0.4 });

      observer.observe(element);

      return () => {
        observer.disconnect();
        if (animationFrame !== null) {
          window.cancelAnimationFrame(animationFrame);
        }
      };
    }

    return () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [value]);

  return (
    <span ref={countRef} aria-label={`${formattedValue}${suffix}`}>
      {formatCount(count)}{suffix}
    </span>
  );
}
