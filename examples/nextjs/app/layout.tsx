import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Age Verification – EUDI Verify (Next)",
  description: "Age Verification",
  icons: {
    icon: "/eu-emblem.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
