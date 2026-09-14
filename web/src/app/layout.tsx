import HSToast from "@/components/HSToast";
import AuthProvider from "@/components/AuthProvider";
import StoreProvider from "@/Redux/StoreProvider";
import type { Metadata } from "next";
import "./global.css";

export const metadata: Metadata = {
    title: "GRANDMASTER — Championship Precision Chess",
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
                <link
                    href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
                    rel="stylesheet"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="bg-surface-container-lowest text-on-surface antialiased">
                <AuthProvider>
                    <StoreProvider>{children}</StoreProvider>
                </AuthProvider>
                <HSToast />
            </body>
        </html>
    );
}
