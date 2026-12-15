import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "coral" | "white" | "yellow";

interface BaseProps {
  variant?: Variant;
  children: ReactNode;
  className?: string;
}

type AnchorProps = BaseProps & { href: string; external?: boolean };
type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

const variants: Record<Variant, string> = {
  coral: "bg-coral",
  white: "bg-white",
  yellow: "bg-yellow",
};

const base =
  "inline-flex min-h-11 items-center justify-center rounded-[10px] border-2 border-ink px-[22px] py-3 text-sm font-extrabold uppercase tracking-wider shadow-hard-md no-underline transition-transform hover:-translate-y-0.5 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/** Hard-shadow sticker button. Renders an <a> when `href` is given, otherwise a <button>. */
export function Button(props: ButtonProps) {
  const { variant = "coral", children, className } = props;
  const classes = cn(base, variants[variant], className);

  if (props.href !== undefined) {
    const external = props.external ?? /^https?:\/\//.test(props.href);
    return (
      <a
        href={props.href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, children: _c, className: _cn, href: _h, ...rest } = props;
  void _v;
  void _c;
  void _cn;
  void _h;
  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
