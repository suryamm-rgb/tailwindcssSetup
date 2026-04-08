import type { HeadingLevel, HeadingElement, SubheadingSize, LabelSize, TextWeight } from './types'

export const LEVEL_TO_CLASS: Record<HeadingLevel, string> = {
  1: 'heading-1',
  2: 'heading-2',
  3: 'heading-3',
  4: 'heading-4',
} as const

export const LEVEL_TO_DEFAULT_ELEMENT: Record<HeadingLevel, HeadingElement> = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
} as const

// // ============================================
// // TEXT WEIGHTS
// // ============================================
export const WEIGHT_TO_CLASS: Record<TextWeight, string> = {
  thin: 'font-thin',
  extralight: 'font-extralight',
  light: 'font-light',
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  extrabold: 'font-extrabold',
  black: 'font-black',
} as const

// ============================================
// SUBHEADINGS
// ============================================
export const SUBHEADING_SIZE_TO_CLASS: Record<SubheadingSize, string> = {
  36: 'subheading-36',
  22: 'subheading-22',
  18: 'subheading-18',
} as const

// Label
export const LABEL_SIZE_TO_CLASS: Record<LabelSize, string> = {
  20: 'label-20',
  18: 'label-18',
} as const
