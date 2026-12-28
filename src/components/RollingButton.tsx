import Link from "next/link";
import type { ReactNode } from "react";

interface RollingButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
  type?: "button" | "submit";
}

export function RollingButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type = "button",
}: RollingButtonProps) {
  const base =
    "group inline-flex items-center justify-center rounded-[8px] px-6 py-3 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer select-none";

  const styles =
    variant === "primary"
      ? "bg-[#FF4400] text-white hover:bg-[#e63d00]"
      : variant === "secondary"
        ? "border border-[#FFF569]/80 bg-[#090909]/35 text-[#FFF569] backdrop-blur-xs hover:border-[#FFF569] hover:bg-[#FFF569]/10"
        : "bg-[#090909] text-[#FFF569] hover:bg-[#1E1E1E]";

  const content = (
    <span className="rr-roll">
      <span className="rr-roll-inner">{children}</span>
      <span className="rr-roll-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

interface RollingNavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function RollingNavLink({
  href,
  children,
  className = "",
  onClick,
}: RollingNavLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center text-[15px] font-medium tracking-[-0.01em] ${className}`}
    >
      <span className="rr-roll">
        <span className="rr-roll-inner">{children}</span>
        <span className="rr-roll-clone" aria-hidden="true">
          {children}
        </span>
      </span>
    </Link>
  );
}
