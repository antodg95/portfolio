import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
    title: "Antonio Di Giulio - Senior Java Developer",
    description: "Portfolio of Antonio Di Giulio, Senior Java Developer with 6+ years of experience in enterprise applications",
    generator: "v0.dev",
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <body className="font-sans">{children}</body>
        </html>
    )
}
