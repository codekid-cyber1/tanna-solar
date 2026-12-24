import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/standard.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanná Solar",
  description: "Solar and battery systems for Nigerian homes and businesses. Work out what you need, pick a system, ask for a quote.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b0906" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-NG"><body>{children}</body></html>;
}
