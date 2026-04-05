import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DAB Agency - Digital Growth, Amplified",
  description:
    "DAB is a forward-thinking digital agency specialising in branding, web development, and growth marketing. We turn bold ideas into remarkable experiences.",
  keywords: ["digital agency", "branding", "web development", "marketing", "DAB"],
  openGraph: {
    title: "DAB Agency - Digital Growth, Amplified",
    description: "We turn bold ideas into remarkable digital experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning className="antialiased">
        {children}
      </body>
    </html>
  );
}
