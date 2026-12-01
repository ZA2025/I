"use client";

import { useEffect, useState } from "react";

export default function TestButton() {
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        left: "20px",
        zIndex: 99999,
        background: "black",
        color: "white",
        padding: "20px",
        pointerEvents: "auto",
      }}
    >
      <p>React: {mounted ? "Loaded" : "Not loaded"}</p>

      <p>Clicks: {count}</p>

      <button
        type="button"
        onClick={() => setCount((prev) => prev + 1)}
        style={{
          background: "red",
          color: "white",
          padding: "15px",
          pointerEvents: "auto",
          touchAction: "manipulation",
        }}
      >
        Test click
      </button>
    </div>
  );
}