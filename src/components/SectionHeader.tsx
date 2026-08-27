import type { Ref } from 'react'
import { motion } from 'framer-motion'

/**
 * Centered section heading: pill eyebrow, two-tone title and optional lead
 * paragraph, all revealed together once the section scrolls into view.
 */
export default function SectionHeader({
  ref,
  isInView,
  eyebrow,
  title,
  highlight,
  description,
}: {
  ref?: Ref<HTMLDivElement>
  isInView: boolean
  eyebrow: string
  title: string
  highlight: string
  description?: string
}) {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center mb-16"
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="inline-block px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-4"
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
      >
        {title}{' '}
        <span className="text-gradient">{highlight}</span>
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-2xl mx-auto text-muted-foreground"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
