import "./globals.css";

export const metadata = {
  title: "NO TE ACABES TULUM | NTAT — Traslados a Zamna Tulum",
  description:
    "Plataforma oficial de reservaciones de transporte redondo desde Playa del Carmen hacia Zamna Tulum.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-neutral-950 text-white antialiased">{children}</body>
    </html>
  );
}
