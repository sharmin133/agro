"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "../context/CartContext";
import {Menu as LucideMenu,X as LucideX,Home,ShoppingBag,Info,Phone,PlusCircle,ShoppingCart} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  const { cartItems } = useCart();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const menuItems = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "Shop", href: "/shop", icon: <ShoppingBag size={18} /> },
    { name: "About Us", href: "/about", icon: <Info size={18} /> },
    { name: "Contact", href: "/contact", icon: <Phone size={18} /> },
  ];

  return (
    <nav className="bg-gradient-to-r from-green-500 via-green-600 to-green-700 shadow-lg">
      <div className="md:mx-24 px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="hidden md:flex w-full items-center justify-between">
            {/* Logo */}
            <div className="w-[250px] flex justify-start">
              <Link href="/">
                <Image
                  src="/image/zettaAgro.png"
                  alt="Logo"
                  width={96}
                  height={96}
                  className="rounded-full"
                  priority
                />
              </Link>
            </div>

            {/* Menu Items */}
            <div className="flex justify-center space-x-10 text-white font-medium">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1 transition ${
                    pathname === item.href ? "text-black" : "hover:text-black"
                  }`}
                >
                  {item.icon} {item.name}
                </Link>
              ))}

              {/* Vendor Add Product */}
              {mounted && session && session.user.role === "vendor" && (
                <Link
                  href="/products/addProduct"
                  className="flex items-center gap-1 text-white hover:text-black transition"
                >
                  <PlusCircle size={18} /> Add Product
                </Link>
              )}
            </div>

            {/* Right Side */}
            <div className="w-[250px] flex items-center justify-end space-x-6">
              {mounted && (
                <Link
                  href="/cart"
                  className="flex items-center gap-2 text-white hover:text-black transition"
                >
                  <ShoppingCart size={24} color="black" /> ({cartItems.length})
                </Link>
              )}

              {!session ? (
                <>
                  <Link href="/login" className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition">
                    Login
                  </Link>
                  <Link href="/register" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-white hover:text-black transition">
                    Register
                  </Link>
                </>
              ) : (
                <button onClick={() => signOut()} className="px-4 py-2 bg-white text-black rounded hover:bg-green-900 transition">
                  Logout
                </button>
              )}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex w-full justify-between items-center">
            <Link href="/">
              <Image src="/image/zettaAgro.png" alt="Logo" width={60} height={60} className="rounded-full" priority />
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <LucideX size={24} /> : <LucideMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-green-500 via-green-600 to-green-700 px-4 pt-4 pb-6 space-y-3 text-white">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href} className={`flex items-center gap-2 px-3 py-2 rounded transition ${pathname === item.href ? "text-black" : "hover:text-black hover:bg-green-400"}`} onClick={() => setIsOpen(false)}>
              {item.icon} {item.name}
            </Link>
          ))}

          {mounted && session && session.user.role === "vendor" && (
            <Link href="/products/addProduct" className="flex items-center gap-2 px-3 py-2 rounded hover:text-black hover:bg-green-400 transition" onClick={() => setIsOpen(false)}>
              <PlusCircle size={18} /> Add Product
            </Link>
          )}

          {mounted && (
            <Link href="/cart" className="flex items-center gap-2 px-3 py-2 rounded hover:text-black hover:bg-green-400 transition">
              <ShoppingCart size={24} /> Cart({cartItems.length})
            </Link>
          )}

          {!session ? (
            <>
              <Link href="/login" className="block px-3 py-2 border border-white rounded hover:bg-white hover:text-black transition">Login</Link>
              <Link href="/register" className="block px-3 py-2 bg-green-400 text-white rounded hover:bg-green-300 hover:text-black transition">Register</Link>
            </>
          ) : (
            <button onClick={() => signOut()} className="block w-auto px-3 py-2 bg-white text-black rounded hover:bg-green-900 transition">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

