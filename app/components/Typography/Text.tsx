"use client";

import React from "react";
import { cn } from "../utilities/ui";
import { TextProps } from "./types";

const TextComponent = React.forwardRef<HTMLElement, TextProps>(
  ({ as: Component = "p", className, children, ...props }, ref) => {
    const classes = cn("paragraph text-grey-400", className);
    return (
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      <Component ref={ref as any} className={classes} {...props}>
        {children}
      </Component>
    );
  },
);

TextComponent.displayName = "Text";

export const Text = React.memo(TextComponent);
