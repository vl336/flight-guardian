/**
 * Кастомные двухцветные SVG-иллюстрации для шагов: уходят от шаблонных
 * монохромных иконок в сторону живого travel-продукта.
 */

export function StepTrackIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#EAF4FF" />
      <rect
        x="9"
        y="13"
        width="30"
        height="22"
        rx="5"
        fill="#FFFFFF"
        stroke="#2563EB"
        strokeWidth="1.75"
      />
      <path d="M9 20H39" stroke="#BFDBFE" strokeWidth="1.5" />
      <rect x="13" y="24" width="12" height="2.5" rx="1.25" fill="#1E3A8A" />
      <rect x="13" y="29" width="8" height="2.2" rx="1.1" fill="#93C5FD" />
      <path d="M32.5 27.5L28 29.2L29.1 26.5L28 23.8L32.5 25.5L35 26.5L32.5 27.5Z" fill="#2563EB" />
      <circle cx="36" cy="14" r="4.5" fill="#10B981" stroke="#EAF4FF" strokeWidth="2" />
    </svg>
  );
}

export function StepCafeIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#FFF4E5" />
      <path
        d="M17 16C17 14.5 18.2 13.5 19.5 13.5M23.5 15.5C23.5 14 24.7 13 26 13"
        stroke="#F59E0B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14 20H30V29C30 33.4183 26.4183 37 22 37C17.5817 37 14 33.4183 14 29V20Z"
        fill="#FFFFFF"
        stroke="#D97706"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M30 22H32.5C34.433 22 36 23.567 36 25.5C36 27.433 34.433 29 32.5 29H30"
        stroke="#D97706"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M14.5 24.5H29.5V29.5H14.5V24.5Z" fill="#FDE68A" />
      <path d="M12 37H32" stroke="#D97706" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function StepLoungeIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12 shrink-0" aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="#EEF2FF" />
      <rect
        x="8"
        y="15"
        width="32"
        height="19"
        rx="5"
        fill="#1E293B"
        stroke="#0F172A"
        strokeWidth="1.5"
      />
      <path d="M8 21.5H40" stroke="#334155" strokeWidth="2.5" />
      <rect x="12.5" y="26.5" width="11" height="2.5" rx="1.25" fill="#94A3B8" />
      <path
        d="M32.5 24.5L33.6 26.8L36.1 27.1L34.3 28.9L34.7 31.4L32.5 30.2L30.3 31.4L30.7 28.9L28.9 27.1L31.4 26.8L32.5 24.5Z"
        fill="#FBBF24"
      />
      <circle cx="15" cy="18.2" r="1.4" fill="#38BDF8" />
      <circle cx="19.5" cy="18.2" r="1.4" fill="#FBBF24" />
    </svg>
  );
}
