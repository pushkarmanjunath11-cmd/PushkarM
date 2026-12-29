import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import "./globals.css";

// Editorial display serif — expressive, optical-size aware.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pushkar.design"),
  title: {
    default: "Pushkar — Independent Web Designer & Developer",
    template: "%s — Pushkar",
  },
  description:
    "I design and develop premium, responsive websites for businesses. Independent web designer and developer.",
  keywords: [
    "web designer",
    "web developer",
    "freelance",
    "responsive design",
    "Next.js",
    "portfolio",
  ],
  openGraph: {
    title: "Pushkar — Independent Web Designer & Developer",
    description:
      "I design and develop premium, responsive websites for businesses.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
