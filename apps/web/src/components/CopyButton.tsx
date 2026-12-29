"use client";

import { useAnnouncement } from "./useAnnouncement";
import { useState, useEffect } from "react";
import { Check, Copy } from "pip-and-pixel";

export function CopyButton({
  value,
  label = "Copy",
}: {
  value: string;
  label?: string;
}) {
  const { status: announcement, announce } = useAnnouncement();
  const [last, setLast] = useState<{ value: string; ok: boolean }>();
  useEffect(() => {
    if (!last) return;
    const timer = setTimeout(() => setLast(undefined), 1800);
    return () => clearTimeout(timer);
  }, [last]);
  const status = last?.value === value ? last : undefined;
  return (
    <>
      {" "}
      <button
        aria-label={label}
        type="button"
        className="btn-outline"
        disabled={!value}
        style={{ minHeight: 28, padding: "0 10px", fontSize: "0.75rem" }}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setLast({ value, ok: true });
            announce(
              label.startsWith("Copy ")
                ? label.slice(5) + " copied to clipboard."
                : "Copied to clipboard.",
            );
          } catch {
            setLast({ value, ok: false });
            window.prompt(
              "Clipboard unavailable. Select and copy this text.",
              value,
            );
          }
        }}
      >
        {status?.ok ? <Check size={14} /> : <Copy size={14} />}
        <span>{status?.ok ? "Copied" : label}</span>
      </button>
      {announcement}
    </>
  );
}
