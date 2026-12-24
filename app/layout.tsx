import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Kept in the project: builds fail at random when Google changes its font links.
const display = localFont({
  src: "./fonts/Anybody.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  variable: "--font-display",
});
const body = localFont({
  src: "./fonts/HankenGrotesk.woff2",
  weight: "100 900",
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Timilehin Adeniran, software engineer",
  description:
    "Timilehin Adeniran is a software engineer in Nigeria who turns ideas into working web apps, with React, Next.js, NestJS and PostgreSQL.",
};

export const viewport: Viewport = { themeColor: "#16206b" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
