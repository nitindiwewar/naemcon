import React from "react";

function BaseIcon({ size = 18, className = "", children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props) {
  return (
    <BaseIcon {...props}>
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </BaseIcon>
  );
}

export function CartIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6" />
      <circle cx="10" cy="19.5" r="1.35" />
      <circle cx="17.5" cy="19.5" r="1.35" />
    </BaseIcon>
  );
}

export function CloseIcon(props) {
  return (
    <BaseIcon {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </BaseIcon>
  );
}

export function MenuIcon(props) {
  return (
    <BaseIcon {...props}>
      <line x1="3" y1="6.5" x2="21" y2="6.5" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17.5" x2="21" y2="17.5" />
    </BaseIcon>
  );
}

export function FilterIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </BaseIcon>
  );
}

export function GridIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
    </BaseIcon>
  );
}

export function TableIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="4" width="18" height="16" rx="1.5" />
      <line x1="3" y1="9.5" x2="21" y2="9.5" />
      <line x1="3" y1="14.5" x2="21" y2="14.5" />
      <line x1="9" y1="9.5" x2="9" y2="20" />
    </BaseIcon>
  );
}

export function CompareIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M8 6H4v12h4" />
      <path d="M16 6h4v12h-4" />
      <line x1="12" y1="4" x2="12" y2="20" />
    </BaseIcon>
  );
}

export function PlusIcon(props) {
  return (
    <BaseIcon {...props}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </BaseIcon>
  );
}

export function MinusIcon(props) {
  return (
    <BaseIcon {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
    </BaseIcon>
  );
}

export function TrashIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M6 7l1 12a2 2 0 0 0 2 1.8h6a2 2 0 0 0 2-1.8L18 7" />
    </BaseIcon>
  );
}

export function ArrowRightIcon(props) {
  return (
    <BaseIcon {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </BaseIcon>
  );
}

export function CheckIcon(props) {
  return (
    <BaseIcon {...props}>
      <polyline points="20 6 9 17 4 12" />
    </BaseIcon>
  );
}

export function CopyIcon(props) {
  return (
    <BaseIcon {...props}>
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </BaseIcon>
  );
}

export function DownloadIcon(props) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4v11" />
      <polyline points="7 11 12 16 17 11" />
      <path d="M5 20h14" />
    </BaseIcon>
  );
}

export function BrandMark({ size = 30, inverse = false, className = "" }) {
  const frameFill = inverse ? "#FFFFFF" : "#0B1F3A";
  const innerStroke = inverse ? "#0B1F3A" : "#FFFFFF";
  const accent = "#C8A84E";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" rx="3" fill={frameFill} />
      <rect x="8.5" y="8.5" width="15" height="15" rx="1.5" stroke={innerStroke} strokeWidth="1.35" />
      <rect x="13" y="13" width="6" height="6" fill={accent} />
      <line x1="11" y1="2" x2="11" y2="5.5" stroke={accent} strokeWidth="1.2" />
      <line x1="21" y1="2" x2="21" y2="5.5" stroke={accent} strokeWidth="1.2" />
      <line x1="11" y1="26.5" x2="11" y2="30" stroke={accent} strokeWidth="1.2" />
      <line x1="21" y1="26.5" x2="21" y2="30" stroke={accent} strokeWidth="1.2" />
    </svg>
  );
}
