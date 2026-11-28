import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehrabdev.ir"),
  title: "Mehrabdev.ir — Creative Developer & Digital Artist",
  description:
    "Mehrab is an independent creative developer building expressive digital experiences through code, motion, and the web.",
  applicationName: "Mehrabdev.ir",
  openGraph: {
    url: "https://mehrabdev.ir",
    siteName: "Mehrabdev.ir",
    title: "Mehrabdev.ir — Creative Developer",
    description:
      "Digital experiences with a pulse. Independent creative developer available for select projects.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#11110f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
