import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "César Fernández García — CV",
  description:
    "CV de César Fernández García: desarrollador backend y full stack. Proyectos hechos con ayuda de IA, con su README en vivo desde GitHub.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
