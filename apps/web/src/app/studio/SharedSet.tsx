"use client";

import { useEffect, useRef, useState } from "react";
import { needsDarkCanvas } from "@/lib/preview";
import { starters } from "./starters";
import {
  defaults,
  readCollection,
  render,
  type Drawing,
  type Settings,
} from "./render";

export function SharedSet({
  drawings,
  save,
}: {
  drawings: Record<string, Drawing>;
  save: (name: string, items: Settings[]) => void;
}) {
  const [starter, setStarter] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [shared, setShared] = useState<ReturnType<typeof readCollection>>(null);
  useEffect(() => {
    const panel = dialog.current!;
    function load() {
      const browsing = location.hash === "#starters";
      setStarter(browsing);
      if (!browsing && !location.hash.startsWith("#set=")) {
        panel.close();
        return;
      }
      setShared(readCollection(location.hash, drawings));
      panel.showModal();
    }
    load();
    window.addEventListener("hashchange", load);
    return () => window.removeEventListener("hashchange", load);
  }, [drawings]);
  const gallery = starter && !shared;
  function switchView(value: typeof shared) {
    setShared(value);
    requestAnimationFrame(() =>
      dialog.current?.querySelector<HTMLElement>("h2")?.focus(),
    );
  }
  function dismiss() {
    dialog.current?.close();
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  }
  return (
    <dialog
      className="shared-set"
      ref={dialog}
      aria-labelledby="set-title"
      onCancel={dismiss}
    >
      <header>
        <small>
          Pip &amp; Pixel · {starter ? "Icon Studio" : "Shared collection"}
        </small>
        <h2 tabIndex={-1} id="set-title">
          {gallery ? "Starter sets" : (shared?.name ?? "Incomplete collection")}
        </h2>
        {gallery ? (
          <p>Preview a set, then save a copy to make it yours.</p>
        ) : shared ? (
          <p>
            {shared.items.length} {shared.items.length === 1 ? "icon" : "icons"}{" "}
            · Save a copy to edit or export in Studio.
          </p>
        ) : (
          <p>
            This link is incomplete or contains unsupported icons. Ask the
            sender for a fresh link.
          </p>
        )}
      </header>
      {gallery && (
        <div className="starter-grid">
          {starters.map(({ name, paper, ids, look }) => {
            const items = ids.map((id) => ({ ...defaults, ...look, id }));
            return (
              <button
                type="button"
                key={name}
                onClick={() => switchView({ name, items })}
              >
                <span className="starter-sample" style={{ background: paper }}>
                  {items.slice(0, 3).map((item) => (
                    <img
                      key={item.id}
                      alt=""
                      width={30}
                      height={30}
                      src={
                        "data:image/svg+xml;charset=utf-8," +
                        encodeURIComponent(
                          render(drawings[item.id], {
                            ...item,
                            size: 30,
                            animated: false,
                          }),
                        )
                      }
                    />
                  ))}
                </span>
                <strong>{name}</strong>
                <small>
                  {ids.length} icons · {look.style ?? defaults.style}
                </small>
              </button>
            );
          })}
        </div>
      )}
      {shared && (
        <ul>
          {shared.items.map((item) => (
            <li key={item.id}>
              <img
                width={34}
                height={34}
                alt=""
                data-dark={needsDarkCanvas(item.color)}
                src={
                  "data:image/svg+xml;charset=utf-8," +
                  encodeURIComponent(
                    render(drawings[item.id], { ...item, size: 34 }),
                  )
                }
              />
              <span>{item.id.replaceAll("-", " ")}</span>
              <small>
                {item.size}px · {item.style}
              </small>
            </li>
          ))}
        </ul>
      )}
      <div className="share-actions">
        {starter && shared ? (
          <button className="btn-outline" onClick={() => switchView(null)}>
            All sets
          </button>
        ) : (
          <button className="btn-outline" onClick={dismiss}>
            {shared ? "Dismiss" : "Close"}
          </button>
        )}
        {shared && (
          <button
            className="btn-primary"
            onClick={() => {
              dismiss();
              save(shared.name, shared.items);
            }}
          >
            Save a copy
          </button>
        )}
      </div>
    </dialog>
  );
}
