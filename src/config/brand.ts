/**
 * Brand palette taken from the supplied SmileWorks Solutions brand board.
 * CSS tokens live in src/styles/globals.css (@theme) — keep both in sync.
 */
export const brand = {
  colors: {
    /** Buttons, headings, navbar, primary backgrounds. */
    primary: "#2E3F6D",
    /** Accents, highlights, secondary buttons. */
    secondary: "#7186BB",
    /** Light backgrounds, cards, sections. */
    supporting: "#E5EDFA",
    /** Main body text. */
    text: "#101018",
    white: "#FFFFFF",
  },
  assets: {
    /** Rounded app-icon mark, works on light and dark surfaces. */
    icon: "/brand/v2/smileworks logo 2.png",
    iconDark: "/brand/v2/smileworks logo 7Small.png",
    /** Transparent mark for dark backgrounds (white + gold). */
    markOnDark: "/brand/smileworks-mark-light.png",
    /** Transparent mark for light backgrounds (charcoal + gold). */
    markOnLight: "/brand/smileworks-mark-dark.png",
  },
} as const;
