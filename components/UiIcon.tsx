import type { ReactNode } from "react";

export type IconName =
  | "menu"
  | "close"
  | "arrowDown"
  | "arrowUpRight"
  | "chevronLeft"
  | "chevronRight"
  | "sparkle"
  | "hair"
  | "nails"
  | "spa"
  | "wax"
  | "brows"
  | "sun"
  | "mapPin";

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
};

const paths: Record<IconName, ReactNode> = {
  menu: <path d="M5 8h14M5 16h14" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  arrowDown: <path d="M12 4v16m-7-7 7 7 7-7" />,
  arrowUpRight: <path d="M7 17 17 7M8 7h9v9" />,
  chevronLeft: <path d="m15 18-6-6 6-6" />,
  chevronRight: <path d="m9 18 6-6-6-6" />,
  sparkle: (
    <>
      <path d="m12 3 1.9 5.9L20 11l-6.1 2.1L12 19l-1.9-5.9L4 11l6.1-2.1L12 3Z" />
      <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </>
  ),
  hair: (
    <>
      <path d="M8 3c3.2 2.2 4.8 5.2 4.8 9S11.2 18.8 8 21" />
      <path d="M16 3c-3.2 2.2-4.8 5.2-4.8 9s1.6 6.8 4.8 9" />
      <path d="M7 7c1.4.4 2.4 1.3 3.1 2.5M17 17c-1.4-.4-2.4-1.3-3.1-2.5" />
    </>
  ),
  nails: (
    <>
      <path d="M8 20V9a4 4 0 0 1 8 0v11" />
      <path d="M8 13h8M5 20h14" />
    </>
  ),
  spa: (
    <>
      <path d="M12 21c-4.7-2.3-7-6.2-7-11 4.8 0 8.7 2.3 11 7" />
      <path d="M12 21c0-7 3.3-11.7 9-14-1 6.7-4 11.3-9 14Z" />
      <path d="M12 21v-7" />
    </>
  ),
  wax: (
    <>
      <path d="M12 3c2 2.3 2 4.2 0 6.2C10 7.2 10 5.3 12 3Z" />
      <path d="M21 12c-2.3 2-4.2 2-6.2 0 2-2 3.9-2 6.2 0Z" />
      <path d="M12 21c-2-2.3-2-4.2 0-6.2 2 2 2 3.9 0 6.2Z" />
      <path d="M3 12c2.3-2 4.2-2 6.2 0-2 2-3.9 2-6.2 0Z" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  brows: (
    <>
      <path d="M3 10c2.2-3.2 5.1-4.8 9-4.8s6.8 1.6 9 4.8" />
      <path d="M3 13c2.2 3.2 5.1 4.8 9 4.8s6.8-1.6 9-4.8" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  mapPin: (
    <>
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

export function UiIcon({ name, size = 18, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className ? `ui-icon ${className}` : "ui-icon"}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="ui-icon whatsapp-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
    >
      <path d="M20.2 11.8a8.3 8.3 0 0 1-12.3 7.3L3 20l.9-4.7A8.3 8.3 0 1 1 20.2 11.8Z" />
      <path d="M8.4 7.7c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.3.3.3.5v.5c0 .3-.2.6-.5.8-.5.3-1.2.4-1.8.3-1.1-.2-2.4-.9-3.5-2-1.2-1.1-1.9-2.4-2.1-3.5-.1-.7 0-1.3.3-1.8Z" />
    </svg>
  );
}
