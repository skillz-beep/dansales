import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DANSales | Connect. Buy. Grow.",
  description: "Explore quality new and used vehicles with DANSales in Kigali, Rwanda. Connect with our team to find your next drive.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          src="https://misma.onrender.com/assets/misma-widget.js?v=20261110-widget-theme-2"
          strategy="afterInteractive"
          data-site-key="9c70d460-c046-4a8a-9c4b-d43ce1e608d9"
          data-endpoint="https://grlrrmebnthxguluybgb.supabase.co/functions/v1/misma-widget"
        />
        {children}
      </body>
    </html>
  );
}
