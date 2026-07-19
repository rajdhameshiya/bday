import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday Manali",
  description: "To the beautiful person out there",
  metadataBase: new URL("https://m-bday-ochre.vercel.app"),
  openGraph: {
    title: "Happy Birthday Manali",
    description: "To the beautiful person out there",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "M ❤️",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Birthday Manali",
    description: "To the beautiful person out there",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
