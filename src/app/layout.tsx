import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nelius Ndung'u — Software Engineer",
  description:
    "Portfolio of Nelius Ndung'u — Software Engineer specialising in Next.js, React, Python, and Machine Learning. Currently based in Nairobi, Kenya.",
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
