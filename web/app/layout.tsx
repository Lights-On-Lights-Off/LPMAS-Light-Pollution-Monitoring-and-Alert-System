import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LPMAS | Greenhouse Light Monitoring",
  description: "Light pollution and intrusion monitoring for controlled-environment horticulture"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en">
    <head>
      <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,600&display=swap" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap" rel="stylesheet" />
    </head>
    <body>{children}</body>
  </html>;
}