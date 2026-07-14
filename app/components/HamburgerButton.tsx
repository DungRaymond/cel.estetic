"use client";

type HamburgerButtonProps = {
  onClick: () => void;
  lineColor?: string;
  lineHeight?: number;
  ariaLabel?: string;
  ariaControls?: string;
  expanded?: boolean;
};

export default function HamburgerButton({
  onClick,
  lineColor = "#000",
  lineHeight = 2,
  ariaLabel = "Open menu",
  ariaControls = "site-navigation-drawer",
  expanded = false,
}: HamburgerButtonProps) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-controls={ariaControls}
      aria-expanded={expanded}
      onClick={onClick}
      style={{
        width: 40,
        height: 40,
        border: `1px solid ${lineColor}`,
        background: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        borderRadius: "50%",
        cursor: "pointer",
        flexShrink: 0,
      }}
    >
      <div style={{ width: 22, height: lineHeight, background: lineColor }} />
      <div style={{ width: 22, height: lineHeight, background: lineColor }} />
      <div style={{ width: 22, height: lineHeight, background: lineColor }} />
    </button>
  );
}
