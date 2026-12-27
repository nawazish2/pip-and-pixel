export type Drawing = { still: string; motion: string };
export type Settings = {
  id: string;
  size: number;
  stroke: number;
  color: string;
  accent: string;
  style: "Outline" | "Filled" | "Duotone";
  animated: boolean;
  speed: number;
  delay: number;
  easing: "Original" | "Linear" | "Smooth" | "Snappy";
  trigger: "Once" | "Hover" | "Loop";
};
export const defaults: Settings = {
  id: "heart",
  size: 24,
  stroke: 1.75,
  color: "#243c89",
  accent: "#ff9990",
  style: "Outline",
  animated: true,
  speed: 1,
  delay: 0,
  easing: "Original",
  trigger: "Once",
};
export const fillable = [
  "heart",
  "star",
  "play",
  "cloud",
  "bookmark",
  "bag",
  "message",
  "droplet",
  "leaf",
  "notification",
  "moon",
  "camera",
  "sparkle",
];
export function fromParams(
  params: URLSearchParams,
  drawings: Record<string, Drawing>,
): Settings {
  const s = { ...defaults };
  const id = params.get("icon") || "";
  if (Object.hasOwn(drawings, id)) s.id = id;
  for (const [key, min, max, step] of [
    ["size", 16, 64, 2],
    ["stroke", 1, 3, 0.25],
    ["speed", 0.25, 2, 0.25],
    ["delay", 0, 2, 0.1],
  ] as const) {
    const n = Number(params.get(key));
    if (
      n >= min &&
      n <= max &&
      Math.abs(Math.round(n / step) - n / step) < 0.0001
    )
      s[key] = n;
  }
  for (const key of ["color", "accent"] as const) {
    const v = params.get(key === "color" ? "ink" : key);
    if (v && /^[0-9a-f]{6}$/i.test(v)) s[key] = "#" + v;
  }
  const style = params.get("style"),
    trigger = params.get("trigger"),
    easing = params.get("easing");
  if (style === "Duotone" || style === "Filled") s.style = style;
  if (trigger === "Hover" || trigger === "Loop") s.trigger = trigger;
  if (easing === "Smooth" || easing === "Snappy" || easing === "Linear")
    s.easing = easing;
  s.animated = params.get("animated") !== "0";
  return s;
}
export function serialize(s: Settings) {
  return new URLSearchParams({
    icon: s.id,
    ink: s.color.slice(1),
    accent: s.accent.slice(1),
    size: String(s.size),
    stroke: String(s.stroke),
    style: s.style,
    animated: String(+s.animated),
    speed: String(s.speed),
    delay: String(s.delay),
    trigger: s.trigger,
    easing: s.easing,
  }).toString();
}
// Keep interior marks visible against a solid fill, even for light custom colors.
function withDetails(raw: string, s: Settings) {
  if (s.style !== "Filled") return raw;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(s.color.slice(i, i + 2), 16));
  const ink = 299 * r + 587 * g + 114 * b > 150000 ? "#10192b" : "#ffffff";
  if (s.id === "camera" || s.id === "moon") {
    return raw.replace("/><path ", `/><path stroke="${ink}" fill="none" `);
  }
  if (["bookmark", "message", "leaf", "droplet"].includes(s.id)) {
    return raw.replace(
      /Z(M[^"]+)"\/>/,
      (_, lines) => `Z"/><path fill="none" stroke="${ink}" d="${lines}"/>`,
    );
  }
  return raw;
}
export function render(d: Drawing, s: Settings) {
  const raw = s.animated && d.motion ? d.motion : d.still;
  const ease = {
    Original: "",
    Linear: "linear",
    Smooth: "ease-in-out",
    Snappy: "cubic-bezier(.2,.8,.2,1)",
  }[s.easing];
  const fill =
    fillable.includes(s.id) && s.style !== "Outline"
      ? s.style === "Filled"
        ? s.color
        : s.accent
      : "none";
  // Scope motion to the selected settings so copies can coexist on one page.
  const scope =
    "pp_" +
    s.id +
    "_" +
    [s.speed, s.delay, s.trigger, s.easing].join("_").replaceAll(".", "_") +
    "_";
  return withDetails(raw, s)
    .replace('width="24" height="24"', `width="${s.size}" height="${s.size}"`)
    .replace('stroke-width="1.75"', `stroke-width="${s.stroke}"`)
    .replaceAll("currentColor", s.color)
    .replace('fill="none"', `fill="${fill}"`)
    .replaceAll("pipPixel_", scope)
    .replace(
      /animation:([\w-]+) ([.\d]+)s ([\w-]+)/g,
      (_, name, time, curve) =>
        `animation:${name} ${+(Number(time) / s.speed).toFixed(3)}s ${ease || curve} ${s.delay}s${s.trigger === "Loop" ? " infinite" : ""}`,
    )
    .replace(/\.pp_[\w-]+\{[^{}]+\}/g, (rule) =>
      s.trigger === "Hover"
        ? rule.replace(
            /animation:([^;}]+)/,
            (_, animation) =>
              `}svg:hover ${rule.split("{")[0]}{animation:${animation}`,
          )
        : rule,
    );
}
export function jsx(svg: string, name: string) {
  const markup = svg
    .replace(
      /<style>(.*?)<\/style>/g,
      (_, css) => "<style>{" + JSON.stringify(css) + "}</style>",
    )
    .replace(/class=/g, "className=")
    .replace(
      /stroke-(width|linecap|linejoin|dasharray|dashoffset)=/g,
      (_, k) => "stroke" + k[0].toUpperCase() + k.slice(1) + "=",
    );
  return `export function ${name}Icon() {\n  return (\n    ${markup}\n  );\n}`;
}

export function css(d: Drawing, s: Settings) {
  const hover = d.motion && s.animated && s.trigger === "Hover";
  const image = (svg: string) =>
    `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  const base = render(d, hover ? { ...s, animated: false } : s);
  const selector = ".pip-" + s.id;
  const rule = `${selector} {\n  display: inline-block;\n  width: ${s.size}px; height: ${s.size}px;\n  background: center / contain no-repeat ${image(base)};\n}`;
  return hover
    ? rule +
        `\n${selector}:hover {\n  background-image: ${image(render(d, { ...s, trigger: "Once" }))};\n}`
    : rule;
}
