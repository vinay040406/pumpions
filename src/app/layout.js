import { Press_Start_2P } from "next/font/google";
import "./globals.css";
import Navbar from "../components/common/Navbar";
import Footer from "@/components/common/Footer";

const pressStart2P = Press_Start_2P({
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Pumpions",
  description: "Own, support & celebrate art.",
  openGraph: {
    title: "Pumpions",
    description: "Own, support & celebrate art.",
    images: ["/meta-image.webp"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${pressStart2P.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col w-full">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
