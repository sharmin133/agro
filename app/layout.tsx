import { lazy } from 'react';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// const Footer = lazy(() => import("./components/Footer"));

import { CartProvider } from "./context/CartContext";
import { CurrencyProvider } from "./context/CurrencyContext";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
         <CurrencyProvider>
        <CartProvider>
          
            <main className="min-h-screen">{children}</main>
            
        </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
