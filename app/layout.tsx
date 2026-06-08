import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tallgrass Digital — Oklahoma Websites Built & Managed for You",
  description:
    "Tallgrass Digital designs, builds, hosts, and quietly maintains websites for Oklahoma businesses. One flat monthly price.",
  authors: [{ name: "Tallgrass Digital" }],
  openGraph: {
    title: "Tallgrass Digital — Oklahoma Websites Built & Managed for You",
    description:
      "Tallgrass Digital designs, builds, hosts, and quietly maintains websites for Oklahoma businesses. One flat monthly price.",
    type: "website",
    images: [
      {
        url: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f9696175-2c82-4de9-8f7a-058fd4154a64/id-preview-734bb3e4--22787af1-bd33-4367-8496-3ca05c62d2b2.lovable.app-1779302211739.png",
      },
    ],
  },
  twitter: {
    card: "summary",
    site: "@Lovable",
    title: "Tallgrass Digital — Oklahoma Websites Built & Managed for You",
    description:
      "Tallgrass Digital designs, builds, hosts, and quietly maintains websites for Oklahoma businesses. One flat monthly price.",
    images: [
      "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/f9696175-2c82-4de9-8f7a-058fd4154a64/id-preview-734bb3e4--22787af1-bd33-4367-8496-3ca05c62d2b2.lovable.app-1779302211739.png",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
