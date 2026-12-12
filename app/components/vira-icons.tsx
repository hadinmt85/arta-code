import type { SVGProps } from "react";

type IconProps = { name: string; size?: number };
type ArrowProps = { size?: number };

export function ServiceIcon({ name, size = 24 }: IconProps) {
  const common: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "monitor":
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="19" height="12.5" rx="2" />
          <path d="M8.5 20.5h7M12 16.5v4" />
        </svg>
      );
    case "cart":
      return (
        <svg {...common}>
          <circle cx="9" cy="20" r="1.4" />
          <circle cx="18" cy="20" r="1.4" />
          <path d="M2.5 3h2.5l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h9.2a1.6 1.6 0 0 0 1.5-1.1L22 7H6" />
        </svg>
      );
    case "pen":
      return (
        <svg {...common}>
          <path d="m12 19 7-7 2 2-7 7-4 1 2-3Z" />
          <path d="m3 21 3-1L18.5 7.5a2.1 2.1 0 0 0-3-3L3 17l0 4Z" />
          <path d="m14 6 4 4" />
        </svg>
      );
    case "book":
      return (
        <svg {...common}>
          <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5v-17Z" />
          <path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20" />
          <path d="M8 6.5h8M8 10h6" />
        </svg>
      );
    case "bot":
      return (
        <svg {...common}>
          <rect x="4" y="7" width="16" height="12" rx="4" />
          <path d="M12 3v4M8 12h.01M16 12h.01M9 16h6" />
          <path d="M1.8 12v3M22.2 12v3" />
        </svg>
      );
    case "panel":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
          <path d="M13 13h4M13 17h4" />
        </svg>
      );
    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1" />
          <path d="M12 2v2M22 12h-2M12 22v-2M2 12h2" />
        </svg>
      );
    case "server":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="7" rx="2" />
          <rect x="3" y="14" width="18" height="7" rx="2" />
          <path d="M7 6.5h.01M7 17.5h.01M12 6.5h4M12 17.5h4" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 19v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
        </svg>
      );
    case "folder":
      return (
        <svg {...common}>
          <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4H10l2 2h6.5A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Z" />
          <path d="M3 9h18" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
          <path d="m8.5 12 2.4 2.4 4.6-5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M6.2 3h3l1.4 5-2.1 1.6a14 14 0 0 0 5.9 5.9L16 13.4l5 1.4v3.1c0 1.2-1 2.1-2.2 2.1C10.6 20 4 13.4 4 5.2 4 4 4.9 3 6.2 3Z" />
        </svg>
      );
    case "telegram":
      return (
        <svg {...common}>
          <path d="m21 3-9.2 18-2.2-6.4L3 12.2 21 3Z" />
          <path d="m9.6 14.6 4.8-4.8" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case "award":
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="6" />
          <path d="M8.6 14.2 7 22l5-2.6L17 22l-1.6-7.8" />
        </svg>
      );
    default:
      return null;
  }
}

export function ArrowLeft({ size = 16 }: ArrowProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}

export function ArrowUpLeft({ size = 16 }: ArrowProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 7 7 17M7 17h8M7 17V9" />
    </svg>
  );
}

export function CheckMark({ size = 14 }: ArrowProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
