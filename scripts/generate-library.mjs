import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const registry = JSON.parse(readFileSync("registry.json", "utf8"));

const reactDir = "packages/react";
const reactSrc = join(reactDir, "src");
const reactIcons = join(reactSrc, "icons");
const shadcnDir = "public/r";

rmSync(reactIcons, { recursive: true, force: true });
rmSync(shadcnDir, { recursive: true, force: true });
mkdirSync(reactIcons, { recursive: true });
mkdirSync(shadcnDir, { recursive: true });

function toPascal(name) {
  return name
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

function svgInnerToJsx(svg) {
  const match = svg.match(/^<svg[^>]*>([\s\S]*?)<\/svg>\s*$/);
  if (!match) throw new Error("Invalid SVG markup: " + svg.slice(0, 80));
  return match[1]
    .trim()
    .replaceAll("stroke-width=", "strokeWidth=")
    .replaceAll("stroke-linecap=", "strokeLinecap=")
    .replaceAll("stroke-linejoin=", "strokeLinejoin=")
    .replaceAll("stroke-dasharray=", "strokeDasharray=")
    .replaceAll("stroke-dashoffset=", "strokeDashoffset=")
    .replaceAll("fill-rule=", "fillRule=")
    .replaceAll("clip-rule=", "clipRule=")
    .replaceAll("class=", "className=")
    .replace(
      /<style>([\s\S]*?)<\/style>/g,
      (_, css) => `<style>{${JSON.stringify(css)}}</style>`,
    );
}

// 1. Write packages/react/package.json
const reactPkg = {
  name: "pip-and-pixel",
  version: pkg.version,
  description:
    `Pip & Pixel icon library for React. ${registry.icons.length} handcrafted 24x24 SVGs, ${registry.icons.filter((icon) => icon.motion).length} pure-CSS animations, and 16 stateful icons with PipProvider defaults.`,
  license: "MIT",
  homepage: "https://pip-and-pixel.vercel.app",
  repository: {
    type: "git",
    url: "https://github.com/nawazish2/pip-and-pixel.git",
    directory: "packages/react",
  },
  bugs: {
    url: "https://github.com/nawazish2/pip-and-pixel/issues",
  },
  type: "module",
  sideEffects: false,
  main: "./dist/index.js",
  module: "./dist/index.js",
  types: "./dist/index.d.ts",
  exports: {
    ".": {
      types: "./dist/index.d.ts",
      import: "./dist/index.js",
    },
    "./icons/*": {
      types: "./dist/icons/*.d.ts",
      import: "./dist/icons/*.js",
    },
  },
  files: ["dist", "README.md"],
  peerDependencies: {
    react: ">=18.0.0",
  },
  keywords: [
    "icons",
    "svg",
    "react",
    "animated-icons",
    "pip-and-pixel",
    "mcp",
    "shadcn",
  ],
};
writeFileSync(
  join(reactDir, "package.json"),
  JSON.stringify(reactPkg, null, 2) + "\n",
);

// 2. Write packages/react/tsconfig.json
const reactTsconfig = {
  compilerOptions: {
    target: "ES2022",
    module: "ESNext",
    moduleResolution: "bundler",
    jsx: "react-jsx",
    declaration: true,
    declarationMap: false,
    outDir: "./dist",
    rootDir: "./src",
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
  },
  include: ["src"],
};
writeFileSync(
  join(reactDir, "tsconfig.json"),
  JSON.stringify(reactTsconfig, null, 2) + "\n",
);

// 3. Write packages/react/src/IconBase.tsx
const iconBaseSource = `"use client";

import {
  createContext,
  forwardRef,
  useContext,
  type ReactNode,
  type SVGProps,
} from "react";

export type PipTrigger = "mount" | "hover" | "always";

export interface PipConfig {
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
  animated?: boolean;
  trigger?: PipTrigger;
}

export interface PipIconProps extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
  animated?: boolean;
  trigger?: PipTrigger;
}

const PipContext = createContext<PipConfig>({});

export function PipProvider({
  children,
  ...config
}: PipConfig & { children: ReactNode }) {
  const parent = useContext(PipContext);
  return (
    <PipContext.Provider value={{ ...parent, ...config }}>
      {children}
    </PipContext.Provider>
  );
}

export function usePipConfig(): PipConfig {
  return useContext(PipContext);
}

export const IconBase = forwardRef<
  SVGSVGElement,
  PipIconProps & { children: ReactNode }
>(function IconBase(
  {
    size,
    strokeWidth,
    color,
    animated: _animated,
    trigger: _trigger,
    children,
    ...rest
  },
  ref,
) {
  const ctx = usePipConfig();
  const resolvedSize = size ?? ctx.size ?? 24;
  const resolvedStroke = strokeWidth ?? ctx.strokeWidth ?? 1.75;
  const resolvedColor = color ?? ctx.color ?? "currentColor";
  const hasLabel = Boolean(rest["aria-label"] || rest["aria-labelledby"]);

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={resolvedSize}
      height={resolvedSize}
      viewBox="0 0 24 24"
      fill="none"
      stroke={resolvedColor}
      strokeWidth={resolvedStroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={hasLabel ? undefined : true}
      role={hasLabel ? "img" : undefined}
      {...rest}
    >
      {children}
    </svg>
  );
});
`;
writeFileSync(join(reactSrc, "IconBase.tsx"), iconBaseSource);

// 3b. Write packages/react/src/StatefulIcons.tsx
const statefulSource = `"use client";

import { CopyIcon } from "./icons/Copy.js";
import { CheckIcon } from "./icons/Check.js";
import { DownloadIcon } from "./icons/Download.js";
import { RefreshIcon } from "./icons/Refresh.js";
import { LockIcon } from "./icons/Lock.js";
import { UnlockIcon } from "./icons/Unlock.js";
import { EyeIcon } from "./icons/Eye.js";
import { EyeOffIcon } from "./icons/EyeOff.js";
import { PlayIcon } from "./icons/Play.js";
import { PauseIcon } from "./icons/Pause.js";
import { SunIcon } from "./icons/Sun.js";
import { MoonIcon } from "./icons/Moon.js";
import { HeartIcon } from "./icons/Heart.js";
import { BookmarkIcon } from "./icons/Bookmark.js";
import { VolumeIcon } from "./icons/Volume.js";
import { VolumeOffIcon } from "./icons/VolumeOff.js";
import { MenuIcon } from "./icons/Menu.js";
import { CloseIcon } from "./icons/Close.js";
import { ChevronRightIcon } from "./icons/ChevronRight.js";
import { ChevronDownIcon } from "./icons/ChevronDown.js";
import { NotificationIcon } from "./icons/Notification.js";
import { BellOffIcon } from "./icons/BellOff.js";
import { MaximizeIcon } from "./icons/Maximize.js";
import { MinimizeIcon } from "./icons/Minimize.js";
import { StarIcon } from "./icons/Star.js";
import { ArrowUpIcon } from "./icons/ArrowUp.js";
import { ArrowDownIcon } from "./icons/ArrowDown.js";
import type { PipIconProps } from "./IconBase.js";

export function CopyStateIcon({
  state = "idle",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "idle" | "done" }) {
  return state === "done" ? (
    <CheckIcon key="done" animated {...props} />
  ) : (
    <CopyIcon key="idle" animated trigger="hover" {...props} />
  );
}

export function DownloadStateIcon({
  state = "idle",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "idle" | "loading" | "done" }) {
  if (state === "loading") return <RefreshIcon key="loading" animated {...props} />;
  if (state === "done") return <CheckIcon key="done" animated {...props} />;
  return <DownloadIcon key="idle" animated trigger="hover" {...props} />;
}

export function LockStateIcon({
  state = "locked",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "locked" | "open" }) {
  return state === "open" ? (
    <UnlockIcon key="open" animated {...props} />
  ) : (
    <LockIcon key="locked" animated {...props} />
  );
}

export function EyeStateIcon({
  state = "show",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "show" | "hide" }) {
  return state === "hide" ? (
    <EyeOffIcon key="hide" {...props} />
  ) : (
    <EyeIcon key="show" animated {...props} />
  );
}

export function PlayStateIcon({
  state = "play",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "play" | "pause" }) {
  return state === "pause" ? (
    <PauseIcon key="pause" {...props} />
  ) : (
    <PlayIcon key="play" animated {...props} />
  );
}

export function ThemeStateIcon({
  state = "light",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "light" | "dark" }) {
  return state === "dark" ? (
    <MoonIcon key="dark" animated {...props} />
  ) : (
    <SunIcon key="light" animated {...props} />
  );
}

export function LikeStateIcon({
  state = "idle",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "idle" | "liked" }) {
  return (
    <HeartIcon
      key={state}
      animated={state === "liked"}
      fill={state === "liked" ? "currentColor" : "none"}
      {...props}
    />
  );
}

export function BookmarkStateIcon({
  state = "idle",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "idle" | "saved" }) {
  return (
    <BookmarkIcon
      key={state}
      animated={state === "saved"}
      fill={state === "saved" ? "currentColor" : "none"}
      {...props}
    />
  );
}

export function VolumeStateIcon({
  state = "on",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "on" | "muted" }) {
  return state === "muted" ? (
    <VolumeOffIcon key="muted" {...props} />
  ) : (
    <VolumeIcon key="on" {...props} />
  );
}

export function MenuStateIcon({
  state = "closed",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "closed" | "open" }) {
  return state === "open" ? (
    <CloseIcon key="open" {...props} />
  ) : (
    <MenuIcon key="closed" {...props} />
  );
}

export function ChevronStateIcon({
  state = "collapsed",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "collapsed" | "expanded" }) {
  return state === "expanded" ? (
    <ChevronDownIcon key="expanded" {...props} />
  ) : (
    <ChevronRightIcon key="collapsed" {...props} />
  );
}

export function BellStateIcon({
  state = "active",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "active" | "muted" }) {
  return state === "muted" ? (
    <BellOffIcon key="muted" {...props} />
  ) : (
    <NotificationIcon key="active" animated {...props} />
  );
}

export function ExpandStateIcon({
  state = "normal",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "normal" | "expanded" }) {
  return state === "expanded" ? (
    <MinimizeIcon key="expanded" {...props} />
  ) : (
    <MaximizeIcon key="normal" {...props} />
  );
}

export function StarStateIcon({
  state = "idle",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "idle" | "starred" }) {
  return (
    <StarIcon
      key={state}
      animated={state === "starred"}
      fill={state === "starred" ? "currentColor" : "none"}
      {...props}
    />
  );
}

export function SortStateIcon({
  state = "asc",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "asc" | "desc" }) {
  return state === "desc" ? (
    <ArrowDownIcon key="desc" {...props} />
  ) : (
    <ArrowUpIcon key="asc" {...props} />
  );
}

export function SyncStateIcon({
  state = "idle",
  ...props
}: Omit<PipIconProps, "animated"> & { state?: "idle" | "syncing" | "done" }) {
  if (state === "syncing") return <RefreshIcon key="syncing" animated {...props} />;
  if (state === "done") return <CheckIcon key="done" animated {...props} />;
  return <RefreshIcon key="idle" animated trigger="hover" {...props} />;
}
`;
writeFileSync(join(reactSrc, "StatefulIcons.tsx"), statefulSource);

// 4. Generate per-icon React components & shadcn /r/*.json files
const indexExports = [
  `export { PipProvider, usePipConfig, IconBase } from "./IconBase.js";`,
  `export type { PipConfig, PipIconProps, PipTrigger } from "./IconBase.js";`,
  `export { CopyStateIcon, DownloadStateIcon, LockStateIcon, EyeStateIcon, PlayStateIcon, ThemeStateIcon, LikeStateIcon, BookmarkStateIcon, VolumeStateIcon, MenuStateIcon, ChevronStateIcon, BellStateIcon, ExpandStateIcon, StarStateIcon, SortStateIcon, SyncStateIcon } from "./StatefulIcons.js";`,
];
const iconNames = [];
const shadcnRegistryItems = [];

for (const icon of registry.icons) {
  const baseName = toPascal(icon.name);
  const componentName = baseName + "Icon";
  iconNames.push(icon.id);

  const staticRaw = readFileSync(icon.svg, "utf8");
  const staticInner = svgInnerToJsx(staticRaw);
  const motionRaw = icon.motion ? readFileSync(icon.motion.svg, "utf8") : null;
  const motionInner = motionRaw ? svgInnerToJsx(motionRaw) : null;

  const iconSource = motionInner
    ? `"use client";

import { forwardRef, useState } from "react";
import { IconBase, usePipConfig, type PipIconProps } from "../IconBase.js";

export const ${componentName} = forwardRef<SVGSVGElement, PipIconProps>(
  function ${componentName}({ animated, trigger, onPointerEnter, ...props }, ref) {
    const ctx = usePipConfig();
    const useMotion = animated ?? ctx.animated ?? false;
    const mode = trigger ?? ctx.trigger ?? "mount";
    const [cycle, setCycle] = useState(0);
    const active = useMotion && (mode !== "hover" || cycle > 0);
    return (
      <IconBase
        ref={ref}
        onPointerEnter={(e) => {
          if (useMotion && mode === "hover") setCycle((c) => c + 1);
          onPointerEnter?.(e);
        }}
        {...props}
      >
        {active ? (
          <g key={cycle}>
            ${motionInner}
          </g>
        ) : (
          <>
            ${staticInner}
          </>
        )}
      </IconBase>
    );
  },
);

export const ${baseName} = ${componentName};
export default ${componentName};
`
    : `"use client";

import { forwardRef } from "react";
import { IconBase, type PipIconProps } from "../IconBase.js";

export const ${componentName} = forwardRef<SVGSVGElement, PipIconProps>(
  function ${componentName}(props, ref) {
    return (
      <IconBase ref={ref} {...props}>
        ${staticInner}
      </IconBase>
    );
  },
);

export const ${baseName} = ${componentName};
export default ${componentName};
`;

  writeFileSync(join(reactIcons, `${baseName}.tsx`), iconSource);
  indexExports.push(
    `export { ${componentName}, ${baseName} } from "./icons/${baseName}.js";`,
  );

  // Standalone zero-dependency TSX component for shadcn registry
  const standaloneTsx = motionInner
    ? `import { forwardRef, type SVGProps } from "react";

export interface ${componentName}Props extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
  animated?: boolean;
}

export const ${componentName} = forwardRef<SVGSVGElement, ${componentName}Props>(
  function ${componentName}(
    { size = 24, strokeWidth = 1.75, color = "currentColor", animated = false, ...props },
    ref,
  ) {
    const hasLabel = Boolean(props["aria-label"] || props["aria-labelledby"]);
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={hasLabel ? undefined : true}
        role={hasLabel ? "img" : undefined}
        {...props}
      >
        {animated ? (
          <>
            ${motionInner}
          </>
        ) : (
          <>
            ${staticInner}
          </>
        )}
      </svg>
    );
  },
);

export default ${componentName};
`
    : `import { forwardRef, type SVGProps } from "react";

export interface ${componentName}Props extends Omit<SVGProps<SVGSVGElement>, "color"> {
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
}

export const ${componentName} = forwardRef<SVGSVGElement, ${componentName}Props>(
  function ${componentName}(
    { size = 24, strokeWidth = 1.75, color = "currentColor", ...props },
    ref,
  ) {
    const hasLabel = Boolean(props["aria-label"] || props["aria-labelledby"]);
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={hasLabel ? undefined : true}
        role={hasLabel ? "img" : undefined}
        {...props}
      >
        ${staticInner}
      </svg>
    );
  },
);

export default ${componentName};
`;

  const shadcnItem = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: icon.id,
    type: "registry:ui",
    title: icon.name,
    description: icon.motion
      ? `${icon.name} icon from Pip & Pixel (${icon.category}, includes animated variant).`
      : `${icon.name} icon from Pip & Pixel (${icon.category}).`,
    dependencies: [],
    files: [
      {
        path: `components/icons/${icon.id}.tsx`,
        type: "registry:ui",
        target: `components/icons/${icon.id}.tsx`,
        content: standaloneTsx,
      },
    ],
  };

  writeFileSync(
    join(shadcnDir, `${icon.id}.json`),
    JSON.stringify(shadcnItem, null, 2) + "\n",
  );

  shadcnRegistryItems.push({
    name: icon.id,
    type: "registry:ui",
    title: icon.name,
    description: shadcnItem.description,
    files: [
      {
        path: `components/icons/${icon.id}.tsx`,
        type: "registry:ui",
      },
    ],
  });
}

indexExports.push(
  `export const iconIds = ${JSON.stringify(iconNames)} as const;`,
);
writeFileSync(join(reactSrc, "index.ts"), indexExports.join("\n") + "\n");

// 4b. Generate shadcn registry items for Interactions
const interactionItems = [
  {
    name: "like-button",
    title: "Like Button",
    description: "Interactive Like pill button with animated Heart icon from Pip & Pixel.",
    content: `"use client";

import { useState } from "react";
import { Heart } from "pip-and-pixel";

export function LikeButton({ initial = false }: { initial?: boolean }) {
  const [liked, setLiked] = useState(initial);
  return (
    <button
      type="button"
      aria-pressed={liked}
      onClick={() => setLiked((v) => !v)}
      className={
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition " +
        (liked
          ? "border-rose-200 bg-rose-50 text-rose-700"
          : "border-slate-200 bg-white text-slate-900 hover:border-slate-300")
      }
    >
      <Heart size={18} animated={liked} fill={liked ? "currentColor" : "none"} />
      <span>{liked ? "Liked" : "Like"}</span>
    </button>
  );
}
`,
  },
  {
    name: "save-button",
    title: "Save Button",
    description: "Interactive Save pill button with animated Bookmark icon from Pip & Pixel.",
    content: `"use client";

import { useState } from "react";
import { Bookmark } from "pip-and-pixel";

export function SaveButton({ initial = false }: { initial?: boolean }) {
  const [saved, setSaved] = useState(initial);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => setSaved((v) => !v)}
      className={
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition " +
        (saved
          ? "border-blue-200 bg-blue-50 text-blue-700"
          : "border-slate-200 bg-white text-slate-900 hover:border-slate-300")
      }
    >
      <Bookmark size={18} animated={saved} fill={saved ? "currentColor" : "none"} />
      <span>{saved ? "Saved" : "Save"}</span>
    </button>
  );
}
`,
  },
  {
    name: "copy-svg-button",
    title: "Copy SVG Button",
    description: "Interactive Copy button that confirms clipboard writes using Pip & Pixel icons.",
    content: `"use client";

import { useState } from "react";
import { Check, Copy } from "pip-and-pixel";

export function CopySvgButton({ value, label = "Copy SVG" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className={
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition " +
        (copied
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-900 hover:border-slate-300")
      }
    >
      {copied ? <Check size={18} /> : <Copy size={18} />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
`,
  },
  {
    name: "theme-toggle",
    title: "Theme Toggle",
    description: "Animated Sun and Moon theme switch powered by Pip & Pixel.",
    content: `"use client";

import { useState } from "react";
import { Moon, Sun } from "pip-and-pixel";

export function ThemeToggle({ onChange }: { onChange?: (dark: boolean) => void }) {
  const [dark, setDark] = useState(false);
  const toggle = () => {
    setDark((v) => {
      onChange?.(!v);
      return !v;
    });
  };
  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={toggle}
      className={
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition " +
        (dark
          ? "border-slate-700 bg-slate-900 text-amber-300"
          : "border-amber-200 bg-amber-50 text-amber-900")
      }
    >
      {dark ? <Moon key="m" size={18} animated /> : <Sun key="s" size={18} animated />}
      <span>{dark ? "Dark" : "Light"}</span>
    </button>
  );
}
`,
  },
  {
    name: "notification-bell",
    title: "Notification Bell",
    description: "Animated Notification bell button with unread dot that clears on click.",
    content: `"use client";

import { useState } from "react";
import { Notification } from "pip-and-pixel";

export function NotificationBell({ initialUnread = true }: { initialUnread?: boolean }) {
  const [unread, setUnread] = useState(initialUnread);
  const [ring, setRing] = useState(0);
  return (
    <button
      type="button"
      onClick={() => {
        setUnread(false);
        setRing((r) => r + 1);
      }}
      className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-slate-300"
    >
      <Notification key={ring} size={18} animated />
      <span>{unread ? "3 unread" : "All caught up"}</span>
      {unread && <span className="h-2 w-2 rounded-full bg-rose-500" aria-hidden="true" />}
    </button>
  );
}
`,
  },
  {
    name: "share-pill",
    title: "Share Pill",
    description: "Share link button that confirms clipboard copy with an animated Check.",
    content: `"use client";

import { useState } from "react";
import { Check, Link } from "pip-and-pixel";

export function SharePill({ url }: { url: string }) {
  const [shared, setShared] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 1600);
      }}
      className={
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition " +
        (shared
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-900 hover:border-slate-300")
      }
    >
      {shared ? <Check size={18} animated /> : <Link size={18} animated trigger="hover" />}
      <span>{shared ? "Link copied" : "Share link"}</span>
    </button>
  );
}
`,
  },
  {
    name: "download-button",
    title: "Download Button",
    description: "Three-state download button transitioning from Download to Refresh to Check.",
    content: `"use client";

import { useState } from "react";
import { Check, Download, Refresh } from "pip-and-pixel";

export function DownloadButton({ onDownload }: { onDownload?: () => void }) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const handle = () => {
    if (state !== "idle") return;
    setState("loading");
    onDownload?.();
    setTimeout(() => setState("done"), 900);
    setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button
      type="button"
      onClick={handle}
      className={
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition " +
        (state === "done"
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-900 hover:border-slate-300")
      }
    >
      {state === "idle" && <Download size={18} animated trigger="hover" />}
      {state === "loading" && <Refresh size={18} animated />}
      {state === "done" && <Check size={18} animated />}
      <span>{state === "idle" ? "Download" : state === "loading" ? "Preparing..." : "Saved"}</span>
    </button>
  );
}
`,
  },
  {
    name: "password-toggle",
    title: "Password Toggle",
    description: "Password input with an animated Eye / EyeOff visibility toggle.",
    content: `"use client";

import { useState } from "react";
import { Eye, EyeOff } from "pip-and-pixel";

export function PasswordToggle({ defaultValue = "pip-and-pixel" }: { defaultValue?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5">
      <input
        type={visible ? "text" : "password"}
        defaultValue={defaultValue}
        aria-label="Password"
        className="w-36 border-0 bg-transparent text-sm text-slate-900 outline-none"
      />
      <button
        type="button"
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((v) => !v)}
        className="text-slate-500 hover:text-slate-900"
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} animated />}
      </button>
    </div>
  );
}
`,
  },
  {
    name: "star-rating",
    title: "Star Rating",
    description: "Interactive 5-star rating bar using animated Star icons.",
    content: `"use client";

import { useState } from "react";
import { Star } from "pip-and-pixel";

export function StarRating({ initial = 4 }: { initial?: number }) {
  const [rating, setRating] = useState(initial);
  const [hovered, setHovered] = useState(0);
  const active = hovered || rating;
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={\`Rate \${n} out of 5\`}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => setRating(n)}
          className={n <= active ? "text-amber-500" : "text-slate-300"}
        >
          <Star
            key={n <= rating ? \`on-\${rating}\` : "off"}
            size={20}
            animated={n === rating}
            fill={n <= active ? "currentColor" : "none"}
          />
        </button>
      ))}
    </div>
  );
}
`,
  },
  {
    name: "copy-code-button",
    title: "Copy Code Button",
    description: "Compact icon-only clipboard button for code blocks with animated Check feedback.",
    content: `"use client";

import { useState } from "react";
import { Check, Copy } from "pip-and-pixel";

export function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy code"}
      onClick={async () => {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
      className={
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition " +
        (copied
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900")
      }
    >
      {copied ? <Check size={16} animated /> : <Copy size={16} animated trigger="hover" />}
    </button>
  );
}
`,
  },
];

for (const study of interactionItems) {
  const itemJson = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: study.name,
    type: "registry:ui",
    title: study.title,
    description: study.description,
    dependencies: ["pip-and-pixel"],
    files: [
      {
        path: `components/pip/${study.name}.tsx`,
        type: "registry:ui",
        target: `components/pip/${study.name}.tsx`,
        content: study.content,
      },
    ],
  };
  writeFileSync(
    join(shadcnDir, `${study.name}.json`),
    JSON.stringify(itemJson, null, 2) + "\n",
  );
  shadcnRegistryItems.push({
    name: study.name,
    type: "registry:ui",
    title: study.title,
    description: study.description,
    files: [{ path: `components/pip/${study.name}.tsx`, type: "registry:ui" }],
  });
}

// 4c. Generate shadcn registry items for all 16 Stateful UI Verb icons
const statefulRegistrySpecs = [
  ["copy-state-icon", "CopyStateIcon", "Stateful Copy -> Check icon component."],
  ["download-state-icon", "DownloadStateIcon", "Three-state Download -> Refresh -> Check icon component."],
  ["lock-state-icon", "LockStateIcon", "Stateful Lock <-> Unlock icon component."],
  ["eye-state-icon", "EyeStateIcon", "Stateful Eye <-> EyeOff visibility icon component."],
  ["play-state-icon", "PlayStateIcon", "Stateful Play <-> Pause media icon component."],
  ["theme-state-icon", "ThemeStateIcon", "Stateful Sun <-> Moon theme icon component."],
  ["like-state-icon", "LikeStateIcon", "Stateful Heart idle <-> liked icon component."],
  ["bookmark-state-icon", "BookmarkStateIcon", "Stateful Bookmark idle <-> saved icon component."],
  ["volume-state-icon", "VolumeStateIcon", "Stateful Volume <-> VolumeOff icon component."],
  ["menu-state-icon", "MenuStateIcon", "Stateful Menu <-> Close drawer icon component."],
  ["chevron-state-icon", "ChevronStateIcon", "Stateful ChevronRight <-> ChevronDown icon component."],
  ["bell-state-icon", "BellStateIcon", "Stateful Notification <-> BellOff icon component."],
  ["expand-state-icon", "ExpandStateIcon", "Stateful Maximize <-> Minimize icon component."],
  ["star-state-icon", "StarStateIcon", "Stateful Star idle <-> starred icon component."],
  ["sort-state-icon", "SortStateIcon", "Stateful ArrowUp <-> ArrowDown sort icon component."],
  ["sync-state-icon", "SyncStateIcon", "Three-state Refresh -> syncing -> Check icon component."],
];

for (const [slug, exportName, description] of statefulRegistrySpecs) {
  const itemJson = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: slug,
    type: "registry:ui",
    title: exportName,
    description,
    dependencies: ["pip-and-pixel"],
    files: [
      {
        path: `components/pip/${slug}.tsx`,
        type: "registry:ui",
        target: `components/pip/${slug}.tsx`,
        content: `"use client";\n\nexport { ${exportName} as default, ${exportName} } from "pip-and-pixel";\n`,
      },
    ],
  };
  writeFileSync(
    join(shadcnDir, `${slug}.json`),
    JSON.stringify(itemJson, null, 2) + "\n",
  );
  shadcnRegistryItems.push({
    name: slug,
    type: "registry:ui",
    title: exportName,
    description,
    files: [{ path: `components/pip/${slug}.tsx`, type: "registry:ui" }],
  });
}

// 5. Write public/r/registry.json
const shadcnRegistry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "pip-and-pixel",
  homepage: "https://pip-and-pixel.vercel.app/",
  items: shadcnRegistryItems,
};
writeFileSync(
  join(shadcnDir, "registry.json"),
  JSON.stringify(shadcnRegistry, null, 2) + "\n",
);

// 6. Mirror registry, llms.txt, and /r/*.json into apps/web/public if apps/web exists
const webPublic = "apps/web/public";
if (existsSync("apps/web")) {
  mkdirSync(webPublic, { recursive: true });
  rmSync(join(webPublic, "r"), { recursive: true, force: true });
  cpSync(shadcnDir, join(webPublic, "r"), { recursive: true });
  cpSync("registry.json", join(webPublic, "registry.json"));
  // Expose the exact SVG paths advertised by registry.json and llms.txt.
  for (const dir of ["Icons", "Motion"]) {
    cpSync(dir, join(webPublic, dir), { recursive: true });
  }
  cpSync("llms.txt", join(webPublic, "llms.txt"));
}

for (const folder of [reactDir, "packages/mcp"]) {
  if (existsSync(folder)) cpSync("LICENSE", join(folder, "LICENSE"));
}

// 7. Sync self-contained assets into packages/mcp so `npx -y pip-and-pixel-mcp` works standalone
const mcpPkgDir = "packages/mcp";
if (existsSync(mcpPkgDir)) {
  const mcpDataDir = join(mcpPkgDir, "dist");
  rmSync(mcpDataDir, { recursive: true, force: true });
  mkdirSync(join(mcpDataDir, "scripts"), { recursive: true });
  mkdirSync(join(mcpDataDir, "mcp"), { recursive: true });
  cpSync("Icons", join(mcpDataDir, "Icons"), { recursive: true });
  cpSync("Motion", join(mcpDataDir, "Motion"), { recursive: true });
  cpSync("registry.json", join(mcpDataDir, "registry.json"));
  cpSync("scripts/catalog.mjs", join(mcpDataDir, "scripts/catalog.mjs"));
  cpSync("mcp/server.mjs", join(mcpDataDir, "mcp/server.mjs"));
}

console.log(
  `Generated packages/react (${registry.icons.length} TSX icons + PipProvider), packages/mcp (standalone dist), and public/r (${shadcnRegistryItems.length} shadcn registry items).`,
);
