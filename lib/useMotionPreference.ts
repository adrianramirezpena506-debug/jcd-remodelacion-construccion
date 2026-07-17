"use client";

import { useEffect, useState } from "react";

export function useLimitedMotion() {
  const [limited, setLimited] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const evaluate = () => {
      const lowCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
      setLimited(reduced.matches || coarse.matches || Boolean(connection?.saveData) || lowCpu);
    };
    evaluate();
    reduced.addEventListener("change", evaluate);
    coarse.addEventListener("change", evaluate);
    return () => {
      reduced.removeEventListener("change", evaluate);
      coarse.removeEventListener("change", evaluate);
    };
  }, []);

  return limited;
}
