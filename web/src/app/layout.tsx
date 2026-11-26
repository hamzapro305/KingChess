import HSToast from "@/components/HSToast";
import AuthProvider from "@/components/AuthProvider";
import StoreProvider from "@/Redux/StoreProvider";
import type { Metadata } from "next";
import "./global.css";
import "./design.css";
import Sprite from "@/components/design/Sprite";

export const metadata: Metadata = {
  title: "Kingsforchess — The thrill of chess",
  description:
    "Ultra-low latency real-time chess engineered for titled players and discerning tactical minds.",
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
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- App Router loads this in the root layout. */}
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Sprite />
        <AuthProvider>
          <StoreProvider>{children}</StoreProvider>
        </AuthProvider>
        <HSToast />
      </body>
    </html>
  );
}
