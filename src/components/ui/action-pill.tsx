import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";

type ActionPillProps = {
  href: string;
  children: ReactNode;
  /** header = compact 8px/16px bar CTA; action = primary 12px/32px pill with arrow */
  variant?: "header" | "action";
  withArrow?: boolean;
  prefetch?: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Primary action pill. Roles resolve per register:
 * Night — cream bg / black text → hover amber / amber-ink.
 * Daylight — ink bg / white text → hover bronze / white.
 */
export function ActionPill({
  href,
  children,
  variant = "action",
  withArrow = true,
  prefetch = true,
  className,
  onClick,
}: ActionPillProps) {
  const sizing =
    variant === "header"
      ? "px-4 py-2 text-[10px] leading-3.5 tracking-[0.12em] lg:px-8 lg:text-[12px] lg:leading-4 lg:tracking-[0.14em]"
      : "px-6 py-2.75 lg:px-8 lg:py-3";

  return (
    <Link
      href={href}
      prefetch={prefetch}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-action font-sans font-medium uppercase whitespace-nowrap text-action-ink no-underline hover:bg-action-hover hover:text-action-hover-ink focus-visible:bg-action-hover focus-visible:text-action-hover-ink ${
        variant === "action" ? "text-[12px] leading-4 tracking-[0.14em]" : ""
      } ${sizing} ${className ?? ""}`}
    >
      {children}
      {withArrow ? (
        <ArrowRightIcon className="block h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transition-none" />
      ) : null}
    </Link>
  );
}
