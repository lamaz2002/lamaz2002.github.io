import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "coral" | "teal" | "butter" | "ghost";
type Size = "md" | "sm" | "icon";

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

interface AnchorProps extends CommonProps {
  href: string;
  external?: boolean;
}

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  disabled?: boolean;
  ariaExpanded?: boolean;
  ariaControls?: string;
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn("px-btn", className);
}

export function PixelButton(props: AnchorProps | ButtonProps) {
  const { children, variant = "default", size = "md", className, onClick, ariaLabel } = props;
  const cls = classes(variant, size, className);

  if ("href" in props && props.href) {
    return (
      <a
        href={props.href}
        className={cls}
        data-variant={variant}
        data-size={size}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(props.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      >
        {children}
      </a>
    );
  }

  const button = props as ButtonProps;
  return (
    <button
      type={button.type ?? "button"}
      className={cls}
      data-variant={variant}
      data-size={size}
      aria-label={ariaLabel}
      aria-expanded={button.ariaExpanded}
      aria-controls={button.ariaControls}
      disabled={button.disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
