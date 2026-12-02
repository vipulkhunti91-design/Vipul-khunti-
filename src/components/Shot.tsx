import { useState } from 'react'
import type { Shot as ShotType } from '../data/projects'

export function ShotImg({ shot, className = '', objectFit = 'cover' }: { shot: ShotType; className?: string; objectFit?: 'cover' | 'contain' }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <div
      className={`group/shot border-glow relative overflow-hidden rounded-2xl border-2 border-line bg-surface shadow-md ${className}`}
    >
      <img
        src={shot.src}
        alt={shot.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full transition-opacity duration-300 ${
          objectFit === 'contain' ? 'object-contain' : 'object-cover'
        } ${status === 'loaded' ? 'opacity-100' : 'opacity-0'}`}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />

      {status !== 'loaded' && (
        <div
          role="img"
          aria-label={shot.alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 p-4 bg-surface text-fg text-center"
        >
          <div className="flex size-10 items-center justify-center rounded-xl border border-line bg-bg/70 text-muted">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>
          <p className="text-xs text-muted line-clamp-3 leading-snug">
            {status === 'error' ? `Preview unavailable: ${shot.alt}` : shot.alt}
          </p>
        </div>
      )}
    </div>
  )
}
