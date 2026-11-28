import type { Metadata } from "next";
import { Host_Grotesk, Chivo_Mono } from "next/font/google";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-host",
  display: "swap",
});

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono-chivo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TuAlmacen.cl — Tu Caja Protegida",
  description:
    "Protege lo que vendes, recupera lo que hoy pierdes. Presentación comercial ejecutiva de TuAlmacen.cl.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CL"
      className={`${hostGrotesk.variable} ${chivoMono.variable} h-full w-full overflow-hidden`}
    >
      <body className="h-full w-full overflow-hidden font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
