
'use client';

import Link from 'next/link';

export function WhatsAppFab() {
  return (
    <Link
      href="https://wa.me/5547989095436"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 h-16 w-16 rounded-full shadow-lg transition-transform hover:scale-110"
      aria-label="Entre em contato pelo WhatsApp"
    >
      <svg
        viewBox="0 0 1024 1024"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path fill="#25D366" d="M512 0a512 512 0 1 0 512 512A512 512 0 0 0 512 0zm0 947.2A435.2 435.2 0 1 1 947.2 512 435.2 435.2 0 0 1 512 947.2z" />
        <path fill="#FFFFFF" d="M729.6 659.2c-9.6-4.8-57.6-28.8-67.2-32s-16-4.8-24 4.8-25.6 32-32 38.4-12.8 4.8-24 0-48-17.6-91.2-56-33.6-43.2-38.4-48-4.8-8 0-12.8c4.8-4.8 9.6-12.8 14.4-17.6s9.6-9.6 14.4-16c4.8-4.8 2.4-9.6 0-14.4s-25.6-62.4-35.2-84.8c-9.6-22.4-19.2-19.2-25.6-19.2h-12.8c-8 0-20.8 4.8-32 16s-38.4 36.8-38.4 89.6 38.4 104 43.2 110.4 76.8 116.8 188.8 166.4c112 49.6 112 32 131.2 30.4s57.6-24 67.2-46.4 9.6-43.2 4.8-48c-4.8-4.8-14.4-9.6-24-14.4z" />
      </svg>
    </Link>
  );
}
