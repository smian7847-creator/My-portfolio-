import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const sizes = {
  sm: { box: 'w-10 h-10 rounded-lg', icon: 'w-5 h-5' },
  md: { box: 'w-12 h-12 rounded-xl', icon: 'w-6 h-6' },
  lg: { box: 'w-14 h-14 rounded-xl', icon: 'w-7 h-7' },
}

/**
 * Rounded tile containing a Lucide icon. `gradient` supplies Tailwind gradient
 * stops (e.g. `from-blue-500 to-cyan-500`); omit it to use a flat background
 * passed through `className`.
 */
export default function GradientIcon({
  icon: Icon,
  gradient,
  size = 'md',
  className,
  iconClassName,
}: {
  icon: LucideIcon
  gradient?: string
  size?: keyof typeof sizes
  className?: string
  iconClassName?: string
}) {
  return (
    <div
      className={cn(
        sizes[size].box,
        gradient && `bg-gradient-to-br ${gradient}`,
        'flex items-center justify-center',
        className,
      )}
    >
      <Icon className={cn(sizes[size].icon, 'text-white', iconClassName)} />
    </div>
  )
}
