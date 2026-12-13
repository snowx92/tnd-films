import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type LineIconName =
  | "layers"
  | "clock"
  | "target"
  | "bulb"
  | "camera"
  | "sliders"
  | "stack"
  | "bolt"
  | "people"
  | "diamond"
  | "trend";

const paths: Record<LineIconName, ReactNode> = {
  layers: (
    <>
      <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
      <path d="m12 12 7-7M16 5h3v3" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 17h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-1.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z" />
      <path d="M12 0v1M3.5 3.5l.7.7M20.5 3.5l-.7.7" />
    </>
  ),
  camera: (
    <>
      <rect x="2.5" y="9" width="13" height="10" rx="1.5" />
      <path d="m15.5 12.5 6-3v9l-6-3" />
      <circle cx="6" cy="5.5" r="2.5" />
      <circle cx="12" cy="5.5" r="2.5" />
    </>
  ),
  sliders: (
    <>
      <path d="M3 6h18M3 12h18M3 18h18" />
      <circle cx="8" cy="6" r="2" fill="var(--canvas)" />
      <circle cx="16" cy="12" r="2" fill="var(--canvas)" />
      <circle cx="10" cy="18" r="2" fill="var(--canvas)" />
    </>
  ),
  stack: (
    <>
      <rect x="2.5" y="7" width="15" height="13" rx="1.5" />
      <path d="M6 4h14.5a1 1 0 0 1 1 1v11" />
      <path d="m8.5 10.5 5 3-5 3v-6Z" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  people: (
    <>
      <circle cx="12" cy="7" r="3" />
      <circle cx="5" cy="9" r="2.2" />
      <circle cx="19" cy="9" r="2.2" />
      <path d="M6.5 20a5.5 5.5 0 0 1 11 0M1.5 18.5a3.8 3.8 0 0 1 5-3.4M22.5 18.5a3.8 3.8 0 0 0-5-3.4" />
    </>
  ),
  diamond: (
    <>
      <path d="M6.5 3.5h11l4 5.5L12 20.5 2.5 9l4-5.5Z" />
      <path d="M2.5 9h19M9 3.5 8 9l4 11.5L16 9l-1-5.5" />
    </>
  ),
  trend: (
    <>
      <path d="m2.5 17.5 6-6 4 4 9-9" />
      <path d="M15.5 6.5h6v6" />
    </>
  ),
};

type LineIconProps = {
  name: LineIconName;
  className?: string;
};

export function LineIcon({ name, className }: LineIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      {paths[name]}
    </svg>
  );
}
