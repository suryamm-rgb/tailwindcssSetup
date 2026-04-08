"use client";

import React from "react";
import { SubheadingProps } from "./types";
import { SUBHEADING_SIZE_TO_CLASS } from "./constants";
import { cn } from "../utilities/ui";

const SubheadingComponent = React.forwardRef<HTMLElement, SubheadingProps>(
  ({ size = 18, as: Component = "p", className, children, ...props }, ref) => {
    const sizeClass = SUBHEADING_SIZE_TO_CLASS[size];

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

SubheadingComponent.displayName = "Subheading";

export const Subheading = React.memo(SubheadingComponent);
