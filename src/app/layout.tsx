import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#d4af37",
};

export const metadata: Metadata = {
  title: "DELISA - Restaurante de Tradición | Sabor Casero y Auténtico",
  description:
    "Comidas típicas ecuatorianas en Guayaquil Norte, Villa Bonita Etapa 2. Domingos desde las 7am: caldo de salchicha, bolones, seco de gallina, corvinas fritas y más. Jueves a sábados: corviches y empanadas desde las 4pm. Pedidos a domicilio al 0985477739.",
  keywords: [
    "DELISA",
    "comidas típicas",
    "Ecuador",
    "Guayaquil",
    "Villa Bonita",
    "corviche",
    "empanada",
    "seco de gallina",
    "caldo de salchicha",
    "bolones",
    "domicilio",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/icon-192.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "DELISA",
  },
  openGraph: {
    title: "DELISA - Restaurante de Tradición",
    description:
      "Sabor Casero y Auténtico - Comidas Típicas Ecuatorianas en Guayaquil Norte",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="DELISA" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content="DELISA" />
        <meta name="msapplication-TileColor" content="#d4af37" />
        <meta name="msapplication-navbutton-color" content="#d4af37" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
