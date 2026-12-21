import type { Metadata } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const sourceCodePro = Source_Code_Pro({
  variable: "--font-source-code-pro",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "SoloBuild AI — Quick Business Setup Services (India)",
  description:
    "Done-for-you digital infrastructure, operations dashboards, and AI automation setups — delivered in 24 to 48 hours.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceCodePro.variable} dark scroll-smooth h-full antialiased`}
    >
      <body className="min-h-screen bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background font-body selection:bg-primary selection:text-on-primary">
        {children}
      </body>
    </html>
  );
}
