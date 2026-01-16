import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const getInter = Inter({
  variable: "--font-get-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cashly",
  description: "Your helpful AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={` ${ getInter.variable } antialiased overflow-x-hidden`}
      >
        { children }
      </body>
    </html>
  );
}
