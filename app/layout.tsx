import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
    title: "Abhudaya Singh | Product Engineer & Founder",
    description: "Portfolio of Abhudaya Singh, a highly capable product builder and systems engineer.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}>
            <body className={`${inter.className} bg-near-black text-white antialiased`}>
                {children}
            </body>
        </html>
    );
}
