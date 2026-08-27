import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const variants = {
  subtle: {
    active: 'bg-white/10 text-white',
    inactive: 'text-muted-foreground hover:text-white hover:bg-white/5',
  },
  gradient: {
    active: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white',
    inactive: 'glass text-muted-foreground hover:text-white',
  },
}

/** Row of selectable pill buttons used to switch between section categories. */
export default function FilterPills({
  items,
  activeItem,
  onSelect,
  variant = 'subtle',
  className,
}: {
  items: readonly string[]
  activeItem: string
  onSelect: (item: string) => void
  variant?: keyof typeof variants
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap justify-center gap-2', className)}>
      {items.map((item) => (
        <motion.button
          key={item}
          onClick={() => onSelect(item)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            'px-4 py-2 rounded-xl text-sm font-medium transition-all',
            item === activeItem
              ? variants[variant].active
              : variants[variant].inactive,
          )}
        >
          {item}
        </motion.button>
      ))}
    </div>
  )
}
