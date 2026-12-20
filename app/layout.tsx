import type { Metadata } from "next";
import "./globals.css";
import Analytics from "./components/Analytics";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LocalBusinessJsonLd from "./components/LocalBusinessJsonLd";

export const metadata: Metadata = {
  title: "Fröb Partner – Maskinhyra",
  description: "Hyr grävmaskin, byggställning och padda i Norrbotten.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sv">
      <body className="flex flex-col min-h-screen">
        <LocalBusinessJsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
