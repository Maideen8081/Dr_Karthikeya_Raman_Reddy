import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-brand hover:bg-brand-hover",
  outline: "border border-ink/15 bg-white text-ink hover:border-ink/40",
  ghost: "text-ink hover:bg-brand-soft",
  light: "bg-white text-ink hover:bg-brand-soft",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-13 px-7 text-base",
};

type Props = {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function buttonClasses({ variant = "primary", size = "md", className }: Omit<Props, "children" | "icon">) {
  return cn(base, variants[variant], sizes[size], className);
}

/** A link styled as a button. External and tel:/mailto: links use a plain anchor. */
export function ButtonLink({
  href,
  variant,
  size,
  icon,
  className,
  children,
  ...rest
}: Props & { href: string } & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls = buttonClasses({ variant, size, className });
  const isPlain = /^(https?:|tel:|mailto:)/.test(href);
  if (isPlain) {
    return (
      <a href={href} className={cls} {...rest}>
        {icon}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {icon}
      {children}
    </Link>
  );
}
