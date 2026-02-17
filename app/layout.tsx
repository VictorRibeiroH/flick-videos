import type React from "react"
import type { Metadata } from "next"
import { Inter, Instrument_Serif } from "next/font/google"
import { ClerkProvider } from '@clerk/nextjs'
import { ptBR } from '@clerk/localizations'
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  title: {
    default: "Flick Videos - Estatísticas Profissionais para sua Pelada",
    template: "%s | Flick Videos",
  },
  description:
    "Transforme seu time de fut7 com rankings automáticos, cartinhas estilo FIFA e estatísticas completas. Rankings, gamificação e gestão de time em uma única plataforma.",
  keywords: [
    "pelada",
    "fut7",
    "futebol",
    "estatísticas",
    "ranking",
    "cartinha fifa",
    "gestão de time",
    "futebol amador",
    "campeonato",
    "gamificação",
  ],
  authors: [{ name: "Cinza Studio", url: "https://cinzastudio.com.br" }],
  creator: "Cinza Studio",
  publisher: "Cinza Studio",
  metadataBase: new URL("https://flick-videos.online"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://flick-videos.online",
    title: "Flick Videos - Estatísticas Profissionais para sua Pelada",
    description:
      "Rankings automáticos, cartinhas estilo FIFA e estatísticas completas para seu time de fut7. Transforme sua pelada em um campeonato profissional.",
    siteName: "Flick Videos",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Flick Videos - Estatísticas para sua Pelada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flick Videos - Estatísticas Profissionais para sua Pelada",
    description:
      "Rankings automáticos, cartinhas estilo FIFA e estatísticas completas para seu time de fut7.",
    creator: "@cinzastudio",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider localization={ptBR}>
      <html lang="pt-BR" className={`${inter.variable} ${instrumentSerif.variable} antialiased`}>
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          />
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:wght@400&display=swap" />
        </head>
        <body className="font-sans antialiased">{children}</body>
      </html>
    </ClerkProvider>
  )
}
