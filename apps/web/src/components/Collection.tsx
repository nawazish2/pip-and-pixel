"use client";
import { useEffect, useState } from "react";
import { Bookmark } from "pip-and-pixel";
const key = "pip-collection-v1";
type Shelf = { saved: string[]; recent: string[] };
export function useCollection() {
  const [shelf, set] = useState<Shelf>({ saved: [], recent: [] });
  useEffect(() => {
    function read() {
      try {
        const data = JSON.parse(localStorage.getItem(key) || "null");
        if (Array.isArray(data?.saved) && Array.isArray(data?.recent))
          set(data);
      } catch {}
    }
    read();
    window.addEventListener("storage", read);
    window.addEventListener("pip-collection", read);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("pip-collection", read);
    };
  }, []);
  function record(id: string, kind: keyof Shelf) {
    const rest = shelf[kind].filter((i) => i !== id);
    const next = {
      ...shelf,
      [kind]:
        kind === "saved" && shelf.saved.includes(id)
          ? rest
          : [id, ...rest].slice(0, kind === "recent" ? 20 : undefined),
    };
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      window.dispatchEvent(new Event("pip-collection"));
    } catch {}
  }
  return { shelf, record };
}
export function Save({
  name,
  saved,
  toggle,
}: {
  name: string;
  saved: boolean;
  toggle: () => void;
}) {
  return (
    <button
      className="pin"
      aria-label={(saved ? "Unsave " : "Save ") + name}
      aria-pressed={saved}
      onClick={toggle}
    >
      <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
