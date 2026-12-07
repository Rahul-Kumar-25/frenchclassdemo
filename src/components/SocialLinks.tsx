import { WHATSAPP_GENERAL } from "@/data/vedaverba";

interface SocialLinksProps {
  includeWhatsApp?: boolean;
}

export function SocialLinks({ includeWhatsApp = false }: SocialLinksProps) {
  return (
    <>
      <a
        href="https://www.instagram.com/VEDAVERBA"
        target="_blank"
        rel="noopener"
        aria-label="Instagram"
        title="Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"
          />
        </svg>
      </a>
      <a
        href="https://www.youtube.com/@vedaverba"
        target="_blank"
        rel="noopener"
        aria-label="YouTube"
        title="YouTube"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.9 28.9 0 0 0 2 12a28.9 28.9 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.9 28.9 0 0 0 22 12a28.9 28.9 0 0 0-.42-4.81ZM10 15.2V8.8L15.6 12 10 15.2Z"
          />
        </svg>
      </a>
      <a
        href="https://www.linkedin.com/company/VEDAVERBA"
        target="_blank"
        rel="noopener"
        aria-label="LinkedIn"
        title="LinkedIn"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="1.75" fill="currentColor" />
          <path
            fill="currentColor"
            d="M5 10h3v9H5v-9Zm5.5 0h2.8v1.3c.5-.8 1.5-1.5 2.8-1.5 2.4 0 3.9 1.5 3.9 4.4V19h-3v-4.2c0-1.3-.5-2.1-1.7-2.1-1.1 0-1.8.8-1.8 2.1V19h-3v-9Z"
          />
        </svg>
      </a>
      {includeWhatsApp && (
        <a
          href={WHATSAPP_GENERAL}
          target="_blank"
          rel="noopener"
          aria-label="WhatsApp"
          title="WhatsApp"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12.04 2a9.92 9.92 0 0 0-8.49 15.05L2.5 21.5l4.59-1.02A9.93 9.93 0 1 0 12.04 2Zm5.79 14.02c-.24.69-1.42 1.32-1.97 1.4-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.39Z"
            />
          </svg>
        </a>
      )}
    </>
  );
}
