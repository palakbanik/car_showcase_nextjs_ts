import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Footer, Navbar } from "@/components";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "CarHub — Find & Rent Your Dream Car",
    description: "Discover some best cars.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${manrope.variable} ${inter.variable} h-full antialiased`}
        >
            <body className="relative min-h-full overflow-x-hidden">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
