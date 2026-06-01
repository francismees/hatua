import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hatua Dashboard",
  description: "Hatua school and internal operations dashboards"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

