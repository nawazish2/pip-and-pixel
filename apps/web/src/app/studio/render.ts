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
// Index the absolute M subpaths in drawing order. The still and motion
// sources sometimes group these contours into different path elements.
type Layers = { body: number[]; details?: number[] };
const layers: Record<string, Layers> = {
  heart: { body: [0] },
  star: { body: [0] },
  play: { body: [0] },
  cloud: { body: [0] },
  bookmark: { body: [0], details: [1] },
  bag: { body: [0] },
  message: { body: [0], details: [1, 2] },
  droplet: { body: [0], details: [1] },
  leaf: { body: [0], details: [1] },
  notification: { body: [1] },
  moon: { body: [0, 2], details: [1] },
  camera: { body: [0], details: [1] },
  sparkle: { body: [0] },
  coffee: { body: [0] },
  folder: { body: [2] },
  "happy-folder": { body: [0], details: [1, 2, 3] },
  "sleepy-cloud": { body: [0], details: [1, 2] },
  bot: { body: [0], details: [4, 5, 6] },
  "pocket-cat": { body: [0], details: [1, 2, 3] },
  "little-whale": { body: [0], details: [1, 2] },
  snail: { body: [0] },
  "toast-pal": { body: [0], details: [1, 2, 3] },
  bunny: { body: [0], details: [1, 2, 3] },
  paw: { body: [0, 1, 2, 3, 4] },
  mushroom: { body: [0], details: [4, 5, 6] },
  "paper-crane": { body: [0], details: [1] },
  "sleepy-bear": { body: [0], details: [1, 2, 3] },
  jellyfish: { body: [0], details: [1, 2] },
  bank: { body: [0] },
  cash: { body: [0], details: [1, 2, 3] },
  calculator: { body: [0], details: [1, 2, 3, 4, 5, 6] },
  percent: { body: [1, 2] },
  "piggy-bank": { body: [0, 4], details: [2, 3] },
  wallet: { body: [2], details: [3] },
  stamp: { body: [0, 1] },
  "paint-roller": { body: [0, 2] },
  eraser: { body: [0], details: [1] },
  "sticky-tape": { body: [0], details: [1] },
  easel: { body: [0], details: [5] },
  swatches: { body: [0], details: [3] },
  vinyl: { body: [0], details: [1, 2, 3] },
  cassette: { body: [0], details: [1, 2, 3, 4] },
  piano: { body: [0], details: [1, 2, 3, 4] },
  radio: { body: [1], details: [2, 3, 4] },
  drum: { body: [0] },
  metronome: { body: [0], details: [1, 2, 3] },
  sunrise: { body: [2] },
  thermometer: { body: [0], details: [1] },
  rain: { body: [0] },
  tornado: { body: [0] },
};
export const fillable = Object.keys(layers);
export const styles = ["Outline", "Filled", "Duotone"] as const;

function luminance(color: string) {
  const [r, g, b] = [1, 3, 5].map((index) => {
    const channel = parseInt(color.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function paintLayers(raw: string, s: Settings) {
  if (s.style === "Outline" || !Object.hasOwn(layers, s.id)) return raw;
  const { body, details } = layers[s.id];
  const fill = s.style === "Filled" ? s.color : s.accent;
  const bg = luminance(fill) + 0.05;
  const fg = luminance(s.color) + 0.05;
  const dark = "#10192b";
  const detailInk =
    Math.max(bg / fg, fg / bg) >= 3
      ? s.color
      : bg / (luminance(dark) + 0.05) > 1.05 / bg
        ? dark
        : "#ffffff";
  let contour = 0;
  // Preserve class and transform attributes on each moving part.
  // The leaf vein extends beyond the blade. Keep the exposed stem in ink.
  if (s.id === "leaf")
    raw = raw.replace("M3 21l11-11", "M6 18L14 10M3 21L5.5 18.5");
  return raw.replace(
    /<path([^>]*?) d="([^"]+)"([^>]*)\/>/g,
    (_, before, d: string, after) =>
      d
        .split(/(?=M)/)
        .map((segment) => {
          const index = contour++;
          const paint = body.includes(index)
            ? ` fill="${fill}"`
            : details?.includes(index)
              ? ` stroke="${detailInk}"`
              : "";
          return `<path${before} d="${segment}"${after}${paint}/>`;
        })
        .join(""),
  );
}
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
export function render(d: Drawing, s: Settings) {
  const raw = s.animated && d.motion ? d.motion : d.still;
  const ease = {
    Original: "",
    Linear: "linear",
    Smooth: "ease-in-out",
    Snappy: "cubic-bezier(.2,.8,.2,1)",
  }[s.easing];
  // Scope motion to the selected settings so copies can coexist on one page.
  const scope =
    "pp_" +
    s.id +
    "_" +
    [s.speed, s.delay, s.trigger, s.easing].join("_").replaceAll(".", "_") +
    "_";
  return paintLayers(raw, s)
    .replace('width="24" height="24"', `width="${s.size}" height="${s.size}"`)
    .replace('stroke-width="1.75"', `stroke-width="${s.stroke}"`)
    .replaceAll("currentColor", s.color)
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

export const groups = ["Size", "Stroke", "Colors", "Style", "Motion"] as const;
export type Group = (typeof groups)[number];

export function applySettings(
  item: Settings,
  source: Settings,
  fields: Group[],
  drawings: Record<string, Drawing>,
): Settings {
  const next = { ...item };
  if (fields.includes("Size")) next.size = source.size;
  if (fields.includes("Stroke")) next.stroke = source.stroke;
  if (fields.includes("Colors")) {
    next.color = source.color;
    if (source.style === "Duotone" && fillable.includes(source.id))
      next.accent = source.accent;
  }
  if (
    fields.includes("Style") &&
    fillable.includes(item.id) &&
    fillable.includes(source.id)
  )
    next.style = source.style;
  if (
    fields.includes("Motion") &&
    drawings[item.id].motion &&
    drawings[source.id].motion
  ) {
    const { animated, speed, delay, easing, trigger } = source;
    Object.assign(next, { animated, speed, delay, easing, trigger });
  }
  return next;
}

// Store each distinct appearance once. Keep IDs stable across catalog reordering.
export function collectionHash(name: string, items: Settings[]) {
  const looks = new Map<string, number>();
  const rows = items.map((item) => {
    const params = new URLSearchParams(serialize(item));
    params.delete("icon");
    const look = params.toString();
    if (!looks.has(look)) looks.set(look, looks.size);
    return item.id + "." + looks.get(look);
  });
  return (
    "#set=1/" +
    encodeURIComponent(name) +
    "/" +
    rows.join(",") +
    "/" +
    [...looks.keys()].join("/")
  );
}

export function readCollection(
  hash: string,
  drawings: Record<string, Drawing>,
) {
  if (!hash.startsWith("#set=1/") || hash.length > 65536) return null;
  const [encoded, rows, ...looks] = hash.slice(7).split("/");
  let name: string;
  try {
    name = decodeURIComponent(encoded);
  } catch {
    return null;
  }
  if (!name.trim() || name.length > 32 || !rows || !looks.length) return null;
  const entries = rows.split(",");
  if (
    entries.length > Object.keys(drawings).length ||
    looks.length > entries.length
  )
    return null;
  const ids = new Set<string>();
  const items: Settings[] = [];
  for (const entry of entries) {
    const match = /^([a-z0-9-]+)\.(\d+)$/.exec(entry);
    if (!match) return null;
    const [, id, index] = match;
    const look = looks[Number(index)];
    if (
      !look ||
      look.length > 200 ||
      !Object.hasOwn(drawings, id) ||
      ids.has(id)
    )
      return null;
    const params = new URLSearchParams(look);
    params.set("icon", id);
    const item = fromParams(params, drawings);
    // Reject truncated links or unsupported settings instead of silently applying defaults.
    if (serialize(item) !== "icon=" + id + "&" + look) return null;
    ids.add(id);
    items.push(item);
  }
  return { name, items };
}

export function copyName(name: string, projects: Record<string, string[]>) {
  let candidate = name;
  for (let i = 2; Object.hasOwn(projects, candidate); i++) {
    const suffix = " (" + i + ")";
    candidate =
      name.slice(0, 32 - suffix.length).replace(/[\uD800-\uDBFF]$/, "") +
      suffix;
  }
  return candidate;
}
