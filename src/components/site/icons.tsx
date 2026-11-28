export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#25D366" />
      <path
        d="M24 11c-7.18 0-13 5.82-13 13 0 2.3.6 4.46 1.65 6.33L11 37l6.86-1.6A12.94 12.94 0 0 0 24 37c7.18 0 13-5.82 13-13s-5.82-13-13-13Z"
        fill="#fff"
      />
      <path
        d="M24 13.4c-5.86 0-10.6 4.74-10.6 10.6 0 2.08.6 4.02 1.64 5.66l-.98 3.58 3.68-.96a10.55 10.55 0 0 0 6.26 2.02c5.86 0 10.6-4.74 10.6-10.6S29.86 13.4 24 13.4Z"
        fill="#25D366"
      />
      <path
        d="M19.6 18.3c.27-.6.56-.62.8-.62h.63c.2 0 .47-.08.73.56.27.65 1 2.25 1.1 2.42.1.17.17.37.03.6-.13.23-.2.37-.4.57-.2.2-.4.45-.58.6-.2.17-.4.36-.17.72.23.37 1 1.65 2.17 2.67 1.5 1.3 2.76 1.72 3.14 1.9.37.2.6.17.8-.1.24-.26.97-1.13 1.23-1.52.26-.37.5-.3.84-.17.33.13 2.13 1 2.5 1.2.37.2.6.3.7.46.1.17.1 1-.23 1.97-.33.96-1.9 1.84-2.6 1.94-.67.1-1.26.44-4.2-.9-3.57-1.63-5.8-5.6-5.98-5.87-.17-.27-1.43-1.9-1.43-3.63 0-1.73.9-2.58 1.23-2.93Z"
        fill="#fff"
      />
    </svg>
  );
}

export function GoogleCalendarIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="8" width="40" height="36" rx="3" fill="#fff" stroke="#DADCE0" strokeWidth="1.5" />
      <rect x="4" y="8" width="40" height="9" rx="3" fill="#1A73E8" />
      <rect x="4" y="13" width="40" height="4" fill="#1A73E8" />
      <rect x="12" y="4" width="3" height="8" rx="1.5" fill="#1A73E8" />
      <rect x="33" y="4" width="3" height="8" rx="1.5" fill="#1A73E8" />
      <rect x="10" y="22" width="7" height="7" fill="#1A73E8" />
      <rect x="20.5" y="22" width="7" height="7" fill="#EA4335" />
      <rect x="31" y="22" width="7" height="7" fill="#FBBC04" />
      <rect x="10" y="32" width="7" height="7" fill="#34A853" />
      <rect x="20.5" y="32" width="7" height="7" fill="#1A73E8" />
    </svg>
  );
}

export function ExcelIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="6" fill="#185C37" />
      <rect x="4" y="4" width="22" height="40" rx="6" fill="#21A366" />
      <rect x="16" y="4" width="10" height="40" fill="#107C41" />
      <path d="M11 15h7.5l4 6.2 4-6.2H34l-7.2 9 7.5 9h-7.8l-4.3-6.6-4.3 6.6H10l7.5-9L11 15Z" fill="#fff" />
    </svg>
  );
}

export function WebIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="6" width="40" height="36" rx="3" fill="#0E0E0E" />
      <rect x="4" y="6" width="40" height="7" rx="3" fill="#F4F3EF" fillOpacity="0.1" />
      <circle cx="9" cy="9.5" r="1.1" fill="#F4F3EF" />
      <circle cx="13" cy="9.5" r="1.1" fill="#F4F3EF" />
      <circle cx="17" cy="9.5" r="1.1" fill="#F4F3EF" />
      <rect x="9" y="18" width="30" height="3" fill="#F4F3EF" />
      <rect x="9" y="25" width="20" height="3" fill="#8A897F" />
      <rect x="9" y="32" width="12" height="6" fill="#F4F3EF" />
    </svg>
  );
}
