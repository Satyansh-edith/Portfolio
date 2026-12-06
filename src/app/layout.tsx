import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://satyanshdubey.vercel.app"),
  verification: { google: "jgr3f07ZeuIU4FnjE-c6N3ixywN-2jNQ7YYGZg6vRdM" },
  alternates: { canonical: "/" },
  title: "Satyansh Dubey | Full-Stack Developer",
  description:
    "Explore the projects of Satyansh Dubey, a full-stack developer in Kolkata and IT student at Heritage Institute of Technology, including his backend work on MAITRI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@300;400;500&family=Syne:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
