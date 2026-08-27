import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Decorative backdrop shared by every section: a hairline top divider plus
 * blurred gradient orbs. Each orb string carries its own position, size and
 * colour classes.
 */
export function SectionBackground({ orbs = [] }: { orbs?: string[] }) {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      {orbs.map((orb) => (
        <div key={orb} className={cn('absolute rounded-full', orb)} />
      ))}
    </>
  )
}

export default function Section({
  id,
  orbs,
  children,
  className,
}: {
  id: string
  orbs?: string[]
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={cn('relative py-24 md:py-32 overflow-hidden', className)}
    >
      <SectionBackground orbs={orbs} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
