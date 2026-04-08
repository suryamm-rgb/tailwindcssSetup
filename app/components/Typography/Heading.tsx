"use client";
import React from "react";
import { HeadingProps } from "./types";
import { LEVEL_TO_CLASS, LEVEL_TO_DEFAULT_ELEMENT } from "./constants";
import { cn } from "../utilities/ui";

const HeadingComponent = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ level, as, className, children, ...props }, ref) => {
    const Component = as || LEVEL_TO_DEFAULT_ELEMENT[level || 1];
    const headingClass = LEVEL_TO_CLASS[level || 1];

    const classes = cn("text-grey-400", headingClass, className);

    return (
      <Component ref={ref} {...props} className={classes}>
        {children}
      </Component>
    );
  },
);

HeadingComponent.displayName = "Heading";

export const Heading = React.memo(HeadingComponent);
