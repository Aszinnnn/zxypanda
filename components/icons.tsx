// SVG Icon components for ZXY Panda
export const LockIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    <circle cx="12" cy="16" r="1" fill="currentColor" />
  </svg>
)

export const ImageIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
)

export const TrophyIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 9H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-2" />
    <path d="M6 9V7c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v2" />
    <ellipse cx="12" cy="4" rx="3" ry="2" />
    <path d="M9 18c-1 1-2 1-3 1s-2 0-3-1" />
    <path d="M15 18c1 1 2 1 3 1s2 0 3-1" />
  </svg>
)

export const CheckCircleIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)

export const QRIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <rect x="2" y="2" width="8" height="8" />
    <rect x="4" y="4" width="4" height="4" fill="white" />
    <rect x="14" y="2" width="8" height="8" />
    <rect x="16" y="4" width="4" height="4" fill="white" />
    <rect x="2" y="14" width="8" height="8" />
    <rect x="4" y="16" width="4" height="4" fill="white" />
    <rect x="14" y="14" width="3" height="3" />
    <rect x="18" y="14" width="4" height="4" />
    <rect x="14" y="19" width="4" height="3" />
    <rect x="19" y="19" width="3" height="3" />
  </svg>
)
