"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function Disclosure({
  label,
  children,
  kind,
}: {
  label: ReactNode;
  children: ReactNode;
  kind: "nav" | "settings";
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const node = ref.current!;
    function outside(e: Event) {
      if (node.open && !node.contains(e.target as Node)) node.open = false;
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  return (
    <details
      ref={ref}
      className={"disclosure " + kind + "-disclosure"}
      onKeyDown={(e) => {
        if (e.key === "Escape" && e.currentTarget.open) {
          e.stopPropagation();
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className={kind === "nav" ? "nav-link" : "btn-outline"}>
        {label}
      </summary>
      <div
        className="disclosure-panel"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) ref.current!.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}
