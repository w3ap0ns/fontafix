import type { Metadata } from "next";

import "./globals.css";

import { Inter, Archivo_Black } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Fontafix · Fontanería profesional en Castellón 24/7",
  description: "Fontaneros profesionales en Castellón. Urgencias 24/7, detección de fugas, instalaciones y calefacción. Presupuesto sin compromiso.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${archivoBlack.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">{children}</body>
    </html>
  );
}
