import type { ComponentType } from 'react'

export interface SlideConfig {
  id: string
  number: string          // "01", "02", …
  title: string           // human-readable label for aria + progress
  component: ComponentType
}

export type TransitionDirection = 'forward' | 'backward'
