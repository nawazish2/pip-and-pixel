import { Moon, Sun } from "pip-and-pixel";

export function CanvasToggle({
  dark,
  toggle,
}: {
  dark: boolean;
  toggle: () => void;
}) {
  const label = dark ? "Light canvas" : "Dark canvas";
  return (
    <button
      type="button"
      className="btn-outline canvas-toggle"
      title={label}
      aria-label={label}
      onClick={toggle}
    >
      {dark ? <Sun size={16} /> : <Moon size={16} />}
      <span>{label}</span>
    </button>
  );
}
