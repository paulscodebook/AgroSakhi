import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, Inter } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "AgroSakhi - AI Agricultural Advisor",
  description:
    "Multimodal AI-powered agricultural advisor for Indian farmers - crop disease detection, weather updates, multilingual support, and blockchain-verified farming guidance",
  generator: "v0.app",
  keywords: ["agriculture", "AI", "farming", "crop disease", "weather", "multilingual", "blockchain"],
  authors: [{ name: "AgroSakhi Team" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
  themeColor: "#16a34a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable} antialiased`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="AgroSakhi" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
