import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Poppins, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })
const poppins = Poppins({ weight: ["400", "500", "600", "700", "800"], subsets: ["latin"] })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ZXY Panda - Bot Discord de Criptografia e Segurança",
  description:
    "ZXY Panda: O bot Discord mais poderoso para criptografia, segurança digital e desafios CTF. Explore ferramentas avançadas de criptografia, esteganografia e QR codes.",
  keywords: "Discord bot, criptografia, segurança, CTF, QR code, esteganografia",
  authors: [{ name: "ZXY Panda" }],
  openGraph: {
    title: "ZXY Panda - Bot Discord de Criptografia",
    description: "Ferramentas avançadas de segurança e criptografia para Discord",
    url: "https://zxypanda.vercel.app",
    siteName: "ZXY Panda",
    images: [
      {
        url: "/images/panda-logo.jpg",
        width: 1200,
        height: 1200,
        alt: "ZXY Panda Bot Logo",
        type: "image/jpeg",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZXY Panda - Bot Discord",
    description: "Ferramentas de criptografia e segurança para Discord",
    images: ["/images/panda-logo.jpg"],
  },
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23A9F578'/><circle cx='35' cy='40' r='8' fill='%23000'/><circle cx='65' cy='40' r='8' fill='%23000'/><path d='M 50 60 Q 40 70 30 65' stroke='%23000' strokeWidth='2' fill='none'/></svg>",
        type: "image/svg+xml",
      },
    ],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="theme-color" content="#A9F578" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${poppins.className} antialiased overflow-x-hidden`}>
        <div id="particles-container" className="fixed inset-0 pointer-events-none overflow-hidden" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
