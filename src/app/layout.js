import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "DanseTonMariage - Cours de danse pour votre mariage",
  description: "Apprenez la Salsa et la Bachata pour votre mariage avec des professeurs expérimentés",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} antialiased flex flex-col min-h-screen bg-blanc-casse`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
