import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "LPMAS | Greenhouse Light Monitoring",
  description: "Light pollution and intrusion monitoring for controlled-environment horticulture"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en">
    <body>{children}</body>
  </html>;
}
