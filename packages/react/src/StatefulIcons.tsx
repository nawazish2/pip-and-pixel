"use client";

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
