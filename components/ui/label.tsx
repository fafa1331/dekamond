import * as React from "react";
import clsx from "clsx";
import { LabelProps } from "@/lib/types";


export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={clsx("text-sm font-medium text-gray-900", className)}
        {...props}
      />
    );
  }
);
Label.displayName = "Label";
