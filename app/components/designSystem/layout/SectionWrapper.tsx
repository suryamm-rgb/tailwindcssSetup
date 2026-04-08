"use client";

import React, { forwardRef, memo } from "react";
import { cn } from "../../utilities/ui";

export interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  background?: string;
  ariaLabelledby?: string;
  id: string;
  sectionId?: string;
  sectionClassName?: string;
  as?: React.ElementType;
}

/**
 * SectionWrapper Component
 *
 * A reusable wrapper component for consistent section spacing and layout.
 * Provides standardized padding and max-width container across all breakpoints.
 *
 * Responsive Padding:
 * - Mobile (up to 768px): 16px horizontal, 40px vertical
 * - Tablet (768px - 1024px): 24px horizontal, 64px vertical
 * - Laptop (1024px - 1280px): 32px horizontal, 64px vertical
 * - Desktop (above 1280px): 48px horizontal, 80px vertical
 *
 * Max Width: 1440px (max-w-360)
 *
 * @example
 * ```tsx
 * <SectionWrapper id="section-1" background="bg-grey-light" ariaLabelledby="heading-id">
 *   <h2 id="heading-id">Section Title</h2>
 *   <p>Content here</p>
 * </SectionWrapper>
 * ```
 */
export const SectionWrapper = memo(
  forwardRef<HTMLElement, SectionWrapperProps>(
    (
      {
        children,
        className = "",
        background = "bg-transparent",
        ariaLabelledby,
        id,
        sectionId,
        sectionClassName,
        as: Component = "section",
        ...props
      },
      ref,
    ) => {
      const finalId = sectionId || id;

      return (
        <Component
          ref={ref}
          id={finalId}
          className={cn(
            "section__wrapper", // Base BEM class
            sectionClassName,
            "px-[clamp(1rem,2.2642vw+0.4623rem,2.5rem)] py-[clamp(2.5rem,6.0377vw+1.066rem,6.5rem)]",
            background,
            className,
          )}
          aria-labelledby={ariaLabelledby}
          {...props}
        >
          <div className="mx-auto max-w-360">{children}</div>
        </Component>
      );
    },
  ),
);

SectionWrapper.displayName = "SectionWrapper";
