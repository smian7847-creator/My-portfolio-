import { useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * Reveal-on-scroll state shared by every page section: a ref to attach to the
 * section header and a one-shot in-view flag driving the entry animations.
 */
export function useSectionInView() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return { ref, isInView }
}
