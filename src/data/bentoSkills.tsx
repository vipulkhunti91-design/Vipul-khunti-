import type { BentoItem } from '../components/BentoGrid'

export const bentoSkillItems: BentoItem[] = [
  {
    id: 'ui-ux',
    categoryNumber: '01',
    title: 'UI/UX Design',
    description:
      'Structuring user flows, wireframes, and high-fidelity mobile interfaces with clear hierarchy.',
    colSpan: 2,
    skills: [
      {
        name: 'UI Design',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M3 9h18" />
            <path d="M9 21V9" />
          </svg>
        ),
      },
      {
        name: 'Wireframing',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M7 7h10" />
            <path d="M7 12h6" />
            <path d="M7 17h8" />
          </svg>
        ),
      },
      {
        name: 'Prototyping',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="6 3 20 12 6 21 6 3" />
          </svg>
        ),
      },
      {
        name: 'User Flows',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="6" r="3" />
            <circle cx="18" cy="18" r="3" />
            <path d="M6 9v3a3 3 0 0 0 3 3h6" />
            <path d="m15 12 3 3-3 3" />
          </svg>
        ),
      },
      {
        name: 'Information Architecture',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect width="6" height="6" x="9" y="3" rx="1" />
            <rect width="6" height="6" x="3" y="15" rx="1" />
            <rect width="6" height="6" x="15" y="15" rx="1" />
            <path d="M12 9v3" />
            <path d="M6 15v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
          </svg>
        ),
      },
      {
        name: 'Design Systems',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2 2 7l10 5 10-5-10-5z" />
            <path d="m2 17 10 5 10-5" />
            <path d="m2 12 10 5 10-5" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'ux-research',
    categoryNumber: '02',
    title: 'UX Research',
    description:
      'Understanding user problems through surveys, interviews, and usability testing.',
    colSpan: 1,
    skills: [
      {
        name: 'User Surveys & Interviews',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        ),
      },
      {
        name: 'Personas & Empathy Maps',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        ),
      },
      {
        name: 'Competitive Analysis',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        ),
      },
      {
        name: 'Usability Testing',
        icon: (
          <svg className="size-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'coding',
    categoryNumber: '03',
    title: 'Coding',
    description:
      'Foundational web structure and styling for responsive layouts.',
    colSpan: 1,
    skills: [
      {
        name: 'HTML',
        icon: (
          <svg className="size-4 fill-[#E34F26]" viewBox="0 0 24 24">
            <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm16.5 5.5H6l.4 4.5h11.2l-.4 4.5-5.2 1.5-5.2-1.5-.2-2.2H4.2l.4 4.5 7.4 2.1 7.4-2.1 1-10.8z" />
          </svg>
        ),
      },
      {
        name: 'CSS',
        icon: (
          <svg className="size-4 fill-[#1572B6]" viewBox="0 0 24 24">
            <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm16.4 5.5H6.1l.3 3.5h11.4l-.4 4.5-5.4 1.5-5.4-1.5-.3-3H4.3l.5 5.3 7.2 2 7.2-2 1-11.8z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'tools',
    categoryNumber: '04',
    title: 'Tools',
    description:
      'Daily software used for interface design, visual graphics, and editing.',
    colSpan: 1,
    skills: [
      {
        name: 'Figma',
        icon: (
          <svg className="size-4" viewBox="0 0 38 57" fill="none">
            <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
            <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
            <path d="M0 9.5a9.5 9.5 0 0 0 9.5 9.5H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
          </svg>
        ),
      },
      {
        name: 'VS Code',
        icon: (
          <svg className="size-4 fill-[#007ACC]" viewBox="0 0 24 24">
            <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .32 8.704l3.523 3.284-3.523 3.284a1 1 0 0 0 .007 1.443l1.322 1.202c.38.346.953.37 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.93a1.5 1.5 0 0 0-.85-1.343zM18 17.202l-6.19-4.87L18 7.462v9.74z" />
          </svg>
        ),
      },
      {
        name: 'Canva',
        icon: (
          <svg className="size-4" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#00C4CC" />
            <path
              d="M15.5 10.5c-.8-1.5-2.2-2-3.5-2-2.8 0-4.5 2-4.5 4.5 0 2.8 2 4.5 4.5 4.5 1.5 0 2.8-.7 3.5-1.8"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'ai-tools',
    categoryNumber: '05',
    title: 'AI Tools',
    description:
      'Used to organize research notes, draft copy, and assist with front-end code.',
    colSpan: 1,
    skills: [
      {
        name: 'ChatGPT',
        icon: (
          <svg className="size-4 fill-[#10A37F]" viewBox="0 0 24 24">
            <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.06 6.06 0 0 0 10.43 0a5.98 5.98 0 0 0-5.45 3.52 6.05 6.05 0 0 0-3.99 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A6.06 6.06 0 0 0 13.57 24a5.98 5.98 0 0 0 5.45-3.52 6.05 6.05 0 0 0 3.99-2.9 6.05 6.05 0 0 0-.73-7.76zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.59a4.5 4.5 0 0 1-4.49 4.49zm-9.66-4.13a4.47 4.47 0 0 1-.53-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.85-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.48 4.48 0 0 1 2.37-1.98v5.68a.77.77 0 0 0 .38.68l5.82 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.67zm2.01-3.02l-.14-.09-4.78-2.78a.78.78 0 0 0-.78 0L9.4 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.14l-2.02-1.17a.08.08 0 0 1-.04-.05V6.07a4.5 4.5 0 0 1 7.37-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5z" />
          </svg>
        ),
      },
      {
        name: 'Claude',
        icon: (
          <svg className="size-4 fill-[#D97757]" viewBox="0 0 24 24">
            <path d="M12 1.5a1 1 0 0 1 1 1v6.05l4.28-4.28a1 1 0 1 1 1.42 1.42L14.41 10l5.09-.85a1 1 0 0 1 .32 1.98l-5.05.84 4.14 3.45a1 1 0 1 1-1.28 1.54L13 13.09V21.5a1 1 0 1 1-2 0v-8.41l-4.63 3.87a1 1 0 1 1-1.28-1.54L9.23 12l-5.05-.84a1 1 0 1 1 .32-1.98L9.59 10 5.3 5.69a1 1 0 1 1 1.42-1.42L11 8.55V2.5a1 1 0 0 1 1-1z" />
          </svg>
        ),
      },
      {
        name: 'Google Antigravity',
        icon: (
          <svg className="size-4" viewBox="0 0 24 24" fill="none">
            <path d="M5 19.5 12 3.5l7 16-4.1-2.3L12 10.5l-2.9 6.7L5 19.5z" fill="#4285F4" />
            <path d="M12 3.5 19 19.5l-4.1-2.3L12 10.5V3.5z" fill="#34A853" />
            <path d="M5 19.5h14l-4.1-2.3H9.1L5 19.5z" fill="#FBBC05" />
            <circle cx="12" cy="14.5" r="1.5" fill="#EA4335" />
          </svg>
        ),
      },
      {
        name: 'OpenAI Codex',
        icon: (
          <svg className="size-4 text-[#10A37F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <rect width="18" height="16" x="3" y="4" rx="3" />
            <path d="m8 9 3 3-3 3" />
            <path d="M13 15h3" />
          </svg>
        ),
      },
    ],
  },
]
