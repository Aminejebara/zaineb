import { createContext, useContext } from 'react'

/** Contexte partagé par chaque slide : délai de base (après rideau), étape courante, navigation. */
export const SlideCtx = createContext({ base: 0, step: 0, goSection: () => {} })
export const useSlide = () => useContext(SlideCtx)

export const EASE = [0.22, 1, 0.36, 1]
export const EASE_IO = [0.76, 0, 0.24, 1]
export const EASE_IN = [0.55, 0, 1, 0.45]
