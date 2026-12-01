import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./polish.css";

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
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
