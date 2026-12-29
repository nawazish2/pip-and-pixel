"use client";
import { useState } from "react";

// Keep the region mounted and replace its contents even for identical messages.
// Local regions also work inside modal dialogs, where the page is inert.
export function useAnnouncement() {
  const [notice, setNotice] = useState({ id: 0, message: "" });
  function announce(message: string) {
    setNotice((prev) => ({ id: prev.id + 1, message }));
  }
  const status = (
    <span
      className="sr-only"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span key={notice.id}>{notice.message}</span>
    </span>
  );
  return { status, announce };
}
