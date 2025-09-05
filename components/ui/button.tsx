import * as React from "react";
import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", disabled, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      primary: "bg-black text-white hover:bg-black/90 focus-visible:ring-black",
      secondary:
        "bg-gray-100 text-gray-900 hover:bg-gray-200 focus-visible:ring-gray-400",
      ghost:
        "bg-transparent text-gray-900 hover:bg-gray-100 focus-visible:ring-gray-300",
    } as const;

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={clsx(base, variants[variant], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
