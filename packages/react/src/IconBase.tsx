"use client";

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
