import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Akhand Pratap Singh | Portfolio",
    description: "3D Animated Portfolio of Akhand Pratap Singh",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={cn(inter.className, "bg-primary text-white antialiased")}>
                {children}
            </body>
        </html>
    );
}
