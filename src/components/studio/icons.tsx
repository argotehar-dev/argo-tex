export function GmailIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="9" width="40" height="30" rx="4" fill="#fff" />
      <path d="M4 13a4 4 0 0 1 4-4h2v30H8a4 4 0 0 1-4-4V13Z" fill="#4285F4" />
      <path d="M44 13a4 4 0 0 0-4-4h-2v30h2a4 4 0 0 0 4-4V13Z" fill="#34A853" />
      <path d="M10 9 24 20 38 9v8L24 28 10 17V9Z" fill="#EA4335" />
      <path d="M4 13a4 4 0 0 1 4-4c1.2 0 2 .4 2 .4V17L4 12.5V13Z" fill="#C5221F" />
      <path d="M44 13a4 4 0 0 0-4-4c-1.2 0-2 .4-2 .4V17l6-4.5V13Z" fill="#FBBC04" />
    </svg>
  );
}

export function LockIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function DoubleCheck({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 6.5 4.5 10 11 2" />
      <path d="M7 9.5 7.5 10 14 2" />
    </svg>
  );
}
