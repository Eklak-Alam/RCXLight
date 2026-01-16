import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";


const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "RCX Light",
  description: "Light up your desire with RCX Light.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {/* Navbar is persistent across pages */}
        <Navbar />
        {children}
        {/* Footer is persistent across pages */}
        <Footer />
      </body>
    </html>
  );
}