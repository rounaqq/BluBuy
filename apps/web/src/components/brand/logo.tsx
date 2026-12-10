import Link from "next/link";
import { cn } from "@/lib/utils";

/** The BluBuy mark: 3 horizontal rounded-right bars and 3 vertical pills in the site theme colour. */
export function LogoMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg viewBox="0 0 36 28" aria-hidden="true" className={cn("h-7 w-9 shrink-0", inverted ? "fill-white" : "fill-brand-600", className)}>
      <path d="M0 1h15a3.5 3.5 0 0 1 0 7H0V1Z" />
      <path d="M0 10.5h15a3.5 3.5 0 0 1 0 7H0v-7Z" />
      <path d="M0 20h15a3.5 3.5 0 0 1 0 7H0v-7Z" />
      <rect x="20.5" y="1" width="4.2" height="26" rx="2.1" />
      <rect x="26.2" y="1" width="4.2" height="26" rx="2.1" />
      <rect x="31.8" y="1" width="4.2" height="26" rx="2.1" />
    </svg>
  );
}

export function Logo({
  className,
  href = "/",
  label,
  inverted = false,
  size = "md",
}: {
  className?: string;
  href?: string | null;
  /** Optional product label shown after the wordmark, e.g. "Seller Central" */
  label?: string;
  inverted?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark inverted={inverted} className={size === "sm" ? "h-6 w-8" : size === "lg" ? "h-9 w-11" : "h-7 w-9"} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display font-semibold tracking-[-0.03em]",
            size === "sm" ? "text-[17px]" : size === "lg" ? "text-2xl" : "text-[19px]",
            inverted ? "text-white" : "text-ink-900",
          )}
        >
          Blu<span className={inverted ? "text-brand-200" : "text-brand-600"}>Buy</span>
        </span>
        {label && (
          <span className={cn("mt-1 text-[11px] font-medium tracking-wide", inverted ? "text-brand-100" : "text-ink-500")}>
            {label}
          </span>
        )}
      </span>
    </span>
  );
  if (href === null) return content;
  return (
    <Link href={href} aria-label="BluBuy home" className="rounded-lg">
      {content}
    </Link>
  );
}
