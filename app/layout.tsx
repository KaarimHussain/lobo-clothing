import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./site.css";
import { MotionRoot, SiteFooter, SiteHeader } from "./site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LOBO Clothing | Wear Your Confidence",
  description: "LOBO Clothing — leaders of bold outfits. Varsity jackets and everyday fashion with cash on delivery across Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={inter.variable}
    >
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MotionRoot />
      </body>
    </html>
  );
}
