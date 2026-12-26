"use client";

import { useState } from "react";
import { Check, Copy } from "pip-and-pixel";

export function CopyButton({
  value,
  label = "Copy",
}: {
  value: string;
  label?: string;
}) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-outline"
      style={{ minHeight: 28, padding: "0 10px", fontSize: "0.75rem" }}
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setOk(true);
        setTimeout(() => setOk(false), 1400);
      }}
    >
      {ok ? <Check size={14} /> : <Copy size={14} />}
      <span>{ok ? "Copied" : label}</span>
    </button>
  );
}
