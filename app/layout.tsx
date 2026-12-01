import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./polish.css";
import "./store.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Andaaz | Wear Your Confidence",
  description: "Everyday fashion made to match your lifestyle.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={inter.variable}
    >
      <body>{children}</body>
    </html>
  );
}
