import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoSync – Smart Home Energy Manager",
  description:
    "Monitor and automate your home energy and water usage with EcoSync's AI-powered Luminous Engine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased pb-20">{children}</body>
    </html>
  );
}
