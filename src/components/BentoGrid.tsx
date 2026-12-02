import type { ReactNode } from 'react'

export interface BentoSkill {
  name: string
  tag?: string
  icon?: ReactNode
}

export interface BentoItem {
  id: string
  title: string
  meta?: string
  badge?: string
  description: string
  icon?: ReactNode
  skills: BentoSkill[]
  colSpan?: 1 | 2
  categoryNumber: string
  tags?: string[]
  cta?: string
}

export interface BentoGridProps {
  items: BentoItem[]
  className?: string
}

export function BentoGrid({ items, className = '' }: BentoGridProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {items.map((item) => {
        const isWide = item.colSpan === 2
        return (
          <div
            key={item.id}
            className={`border-glow flex flex-col justify-between rounded-2xl border border-line bg-surface/45 p-6 md:p-7 ${
              isWide ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <div>
              <div className="flex items-baseline gap-3 border-b border-line/60 pb-4">
                <span className="font-mono text-xs text-muted">{item.categoryNumber}</span>
                <h3 className="font-serif text-2xl font-normal text-fg tracking-tight">
                  {item.title}
                </h3>
              </div>

              <p className="mt-4 text-sm text-muted leading-relaxed">
                {item.description}
              </p>

              <ul
                className={`mt-5 ${
                  isWide
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3'
                    : 'space-y-3'
                }`}
              >
                {item.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center gap-3 text-sm text-fg/90"
                  >
                    {skill.icon ? (
                      <span aria-hidden="true" className="shrink-0 size-4 flex items-center justify-center">
                        {skill.icon}
                      </span>
                    ) : (
                      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" />
                    )}
                    <span className="font-medium">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )
      })}
    </div>
  )
}
