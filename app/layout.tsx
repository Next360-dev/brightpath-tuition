import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Nunito_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-primary",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-secondary",
});

export const metadata: Metadata = {
  title: {
    default: "BrightPath Home Tuition",
    template: "%s | BrightPath Home Tuition",
  },
  description:
    "Personalized Learning for Every Student. Quality learning support from experienced tutors for all grades and subjects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${nunitoSans.variable}`}>
      <body className="font-secondary bg-neutral-background text-text-primary min-h-screen">
        {children}
      </body>
    </html>
  );
}
