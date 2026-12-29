import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const chelseaMarket = localFont({
  src: "../../node_modules/@fontsource/chelsea-market/files/chelsea-market-latin-400-normal.woff2",
  variable: "--font-chelsea-market",
  weight: "400",
});

const geistMono = localFont({
  src: "../../node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const instrumentSerif = localFont({
  src: [
    { path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  title: "N. Bora — Creative Developer",
  description:
    "Full-stack developer based in Phnom Penh, building considered websites and applications from the first sketch to the final line of code.",
  keywords: [
    "Bora",
    "Full-Stack Developer",
    "Creative Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Phnom Penh",
  ],
  authors: [{ name: "N. Bora" }],
  openGraph: {
    title: "N. Bora — Creative Developer",
    description:
      "Full-stack developer based in Phnom Penh, building considered websites and applications.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chelseaMarket.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void text-bone">{children}</body>
    </html>
  );
}
