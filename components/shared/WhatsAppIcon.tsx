/**
 * WhatsApp-style glyph (chat bubble with a phone handset), drawn in currentColor so it takes the text colour.
 * Decorative: always pair it with a visible label or an aria-label on the parent link.
 */
export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 24 24" fill="none" className={className}>
      {/* Bubble with its tail at the bottom left */}
      <path
        d="M12 2.75a9.25 9.25 0 0 0-7.95 13.98L2.75 21.25l4.62-1.25A9.25 9.25 0 1 0 12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Handset */}
      <path
        transform="translate(6.6 6.6) scale(0.45)"
        fill="currentColor"
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
      />
    </svg>
  );
}
