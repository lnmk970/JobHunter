import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JobPilot Germany",
  description:
    "AI job-search copilot for international professionals in Germany",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
