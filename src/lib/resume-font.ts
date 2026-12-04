import localFont from "next/font/local";

// Static, hinted Inter TTFs (not the variable cut). Chromium's PDF
// generator embeds DM Sans / Fraunces variable fonts as Type 3, which
// breaks kerning and splits words in copy/paste and screenshots.
export const fontResume = localFont({
  src: [
    {
      path: "../fonts/inter/Inter-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/inter/Inter-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/inter/Inter-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/inter/Inter-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  display: "block",
  preload: true,
  adjustFontFallback: false,
  variable: "--font-resume",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
