import { Suspense } from "react";
import { SectionWrapper } from "../components/designSystem/layout";
import { Heading } from "../components/Typography";

export const metadata = {
  title: "Fluid Typography Generator",
  description: "Generate CSS clamp() formulas for fluid typography",
};

export default function FluidTypographyPage() {
  return (
    <Suspense>
      <SectionWrapper id="fluid-typography">
        <Heading level={1}>Heading</Heading>
        <Heading level={2}>Heading</Heading>
        <Heading level={3}>Heading</Heading>
        <Heading level={4}>Heading</Heading>
      </SectionWrapper>
    </Suspense>
  );
}
