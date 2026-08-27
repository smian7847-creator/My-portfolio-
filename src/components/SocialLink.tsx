import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { SocialLinkData } from '@/lib/site-data'

const sizes = {
  sm: { box: 'w-10 h-10 rounded-lg', icon: 'w-4 h-4' },
  md: { box: 'w-12 h-12 rounded-xl', icon: 'w-5 h-5' },
}

/**
 * Glass icon button linking to a social profile, tinted with the network's
 * brand colour on hover via the `--brand` CSS variable.
 */
export default function SocialLink({
  social,
  size = 'md',
  className,
}: {
  social: SocialLinkData
  size?: keyof typeof sizes
  className?: string
}) {
  return (
    <motion.a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
      style={{ '--brand': social.brand } as React.CSSProperties}
      className={cn(
        sizes[size].box,
        'glass flex items-center justify-center text-muted-foreground transition-colors duration-300 hover:text-[var(--brand)] hover:bg-[var(--brand)]/10 hover:shadow-lg hover:shadow-[var(--brand)]/20',
        className,
      )}
      aria-label={social.label}
    >
      <social.icon className={sizes[size].icon} />
    </motion.a>
  )
}
