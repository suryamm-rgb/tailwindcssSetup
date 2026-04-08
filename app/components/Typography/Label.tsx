"use client";

import React from "react";
import { LabelProps } from "./types";
import { LABEL_SIZE_TO_CLASS } from "./constants";
import { cn } from "../utilities/ui";

const LabelComponent = React.forwardRef<HTMLElement, LabelProps>(
  (
    { size = 18, as: Component = "label", className, children, ...props },
    ref,
  ) => {
    const sizeClass = LABEL_SIZE_TO_CLASS[size];

    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <Component
        ref={ref as any}
        className={cn(sizeClass, "text-grey-400", className)}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

LabelComponent.displayName = "Label";

export const Label = React.memo(LabelComponent);
