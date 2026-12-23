// The site's two languages. The copy was written German-first for the German
// Mittelstand: a visitor from Germany, Austria, Switzerland or Liechtenstein
// sees German, one from elsewhere the language their browser asks for
// (Accept-Language), until they use the switch in the navbar or the footer.
// Its choice lives in a cookie rather than the URL, so switching never changes
// a link someone shared. useLocaleSwitch (app/components/language-flip.tsx)
// writes the cookie and refreshes.
//
// This file is deliberately import-free so client components can use the type
// and the cookie name; resolving the language server-side (cookie, country,
// browser's preference) lives in utils/locale-server.ts (next/headers must not
// reach the client bundle).
export type Locale = "de" | "en";

export const LOCALE_COOKIE = "raban-locale";
