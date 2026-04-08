// Heading
export type HeadingLevel = 1 | 2 | 3 | 4

export type HeadingElement = 'h1' | 'h2' | 'h3' | 'h4' | 'div' | 'span'

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel
  as?: HeadingElement
  weight?: TextWeight
  className?: string
  children: React.ReactNode
}
export type TextWeight =
  | 'thin'
  | 'extralight'
  | 'light'
  | 'normal'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'extrabold'
  | 'black'

// Text (Paragraph)
export type TextElement = 'p' | 'div' | 'span'

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: TextElement
  className?: string
  children: React.ReactNode
}

// ============================================
// SUBHEADING TYPES
// ============================================
export type SubheadingSize = 36 | 22 | 18

export type SubheadingElement = 'p' | 'div' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

export interface SubheadingProps extends React.HTMLAttributes<HTMLElement> {
  size?: SubheadingSize
  as?: SubheadingElement
  className?: string
  children: React.ReactNode
}

// ============================================
// PARAGRAPH TYPES
// ============================================
export type ParagraphSize = 'md' | 'sm' | 'xs'

// Label
export type LabelSize = 20 | 18

export type LabelElement = 'label' | 'span' | 'div'

export interface LabelProps extends React.HTMLAttributes<HTMLElement> {
  size?: LabelSize
  as?: LabelElement
  className?: string
  children: React.ReactNode
}
