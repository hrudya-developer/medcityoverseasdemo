
import "./globals.css";

import { Nunito } from "next/font/google";
import Script from "next/script";
import StoreProvider from "@/lib/redux/StoreProvider";

const nunito = Nunito({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    style: ["normal", "italic"],
    display: "swap",
    variable: "--font-nunito-loaded",
});

export default function RootLayout({ children }) {
    return (
        <html
            lang="en-IN"
            data-theme="mytheme"
            data-scroll-behavior="smooth"
            suppressHydrationWarning
            className={`
                ${nunito.variable}
                h-full
                scroll-smooth
            `}
        >
            <head>
                {/* Establish early connections */}
                <link
                    rel="preconnect"
                    href="https://www.youtube.com"
                />

                <link
                    rel="preconnect"
                    href="https://www.google.com"
                />

                <link
                    rel="preconnect"
                    href="https://i.ytimg.com"
                />

                <link
                    rel="preconnect"
                    href="https://www.youtube-nocookie.com"
                />

                <link
                    rel="dns-prefetch"
                    href="https://www.youtube.com"
                />
            </head>

            {/* Load YouTube API early */}
            <Script
                src="https://www.youtube.com/iframe_api"
                strategy="beforeInteractive"
            />

            <body
                id="page-top"
                className="
                    flex
                    min-h-full
                    flex-col
                    bg-white
                    font-nunito
                    text-slate-900
                    antialiased
                "
            >
                <StoreProvider>
                    {children}
                </StoreProvider>
            </body>
        </html>
    );
}
