import { SessionProvider } from "next-auth/react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";



export default function CartLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
   <SessionProvider>
 <Navbar></Navbar>
        <main>{children}</main>
        <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}