"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "../context/CartContext";

import {
  Menu as LucideMenu,
  X as LucideX,
  Home,
  ShoppingBag,
  Info,
  PlusCircle,
  ShoppingCart,
  Settings,
  Mail,
} from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
  const { cartItems } = useCart();
  const [mounted, setMounted] = useState(false);

  // Separate states for desktop and mobile currency dropdowns
  const [showDesktopCurrency, setShowDesktopCurrency] = useState(false);
  const [showMobileCurrency, setShowMobileCurrency] = useState(false);

  const { currency, setCurrency } = useCurrency();
  const desktopCurrencyRef = useRef<HTMLDivElement>(null);
  const mobileCurrencyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const savedCurrency = localStorage.getItem("currency");
    if (savedCurrency) setCurrency(savedCurrency);

    const handleClickOutside = (event: MouseEvent) => {
      if (
        desktopCurrencyRef.current &&
        !desktopCurrencyRef.current.contains(event.target as Node)
      ) {
        setShowDesktopCurrency(false);
      }
      if (
        mobileCurrencyRef.current &&
        !mobileCurrencyRef.current.contains(event.target as Node)
      ) {
        setShowMobileCurrency(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setCurrency]);

  const handleCurrencyChange = (newCurrency: string) => {
    setCurrency(newCurrency);
    localStorage.setItem("currency", newCurrency);
    setShowDesktopCurrency(false);
    setShowMobileCurrency(false);
  };

  const menuItems = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "Shop", href: "/shop", icon: <ShoppingBag size={18} /> },
    { name: "About Us", href: "/about", icon: <Info size={18} /> },
    { name: "Contact", href: "/contact", icon: <Mail size={18} /> },
  ];

  return (
    <nav className="flex justify-center bg-gradient-to-r  from-green-500 via-green-600 to-green-700 shadow-lg relative">
      <div className="px-4 md:px-6 lg:px-8 max-w-[1920px] mx-24 w-full">
        <div className="flex items-center justify-between">
          {/* Desktop */}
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

              {/* {mounted && session && session.user.role === "vendor" && (
                <Link
                  href="/products/addProduct"
                  className="flex items-center gap-1 text-white hover:text-black transition"
                >
                  <PlusCircle size={18} /> Add Product
                </Link>
              )} */}

                {mounted && session && session.user.role === "vendor" && (
                <Link
                  href="dashboard"
                  className="flex items-center gap-1 text-white hover:text-black transition"
                >
                  <PlusCircle size={18} />Dashboard
                </Link>
              )}
              
            </div>

            {/* Right Side */}
            <div className="w-[250px] flex items-center justify-end space-x-4 relative">
              {mounted && (
                <Link
                  href="/cart"
                  className="flex items-center gap-2 text-white hover:text-black transition"
                >
                  <ShoppingCart size={24} color="black" /> ({cartItems.length})
                </Link>
              )}

              {/* Desktop Currency */}
              <div className="relative" ref={desktopCurrencyRef}>
                <button
                  className="flex items-center gap-1 text-white px-3 py-2 border border-white rounded hover:bg-white hover:text-black transition"
                  onClick={() => setShowDesktopCurrency(!showDesktopCurrency)}
                >
                  <Settings size={18} /> {currency}
                </button>
                {showDesktopCurrency && (
                  <div className="absolute right-0 mt-2 w-32 bg-white rounded shadow-lg text-black z-50">
                    {["BDT", "USD"].map((cur) => (
                      <button
                        key={cur}
                        className={`block w-full text-left px-4 py-2 hover:bg-green-100 ${
                          cur === currency ? "font-bold" : ""
                        }`}
                        onClick={() => handleCurrencyChange(cur)}
                      >
                        {cur}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {!session ? (
                <Link
                  href="/login"
                  className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition"
                >
                  Login
                </Link>
              ) : (
                <button
                  onClick={() => signOut()}
                  className="px-4 py-2 bg-white text-black rounded hover:bg-green-900 transition"
                >
                  Logout
                </button>
              )}
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex w-full justify-between items-center">
            <Link href="/">
              <Image
                src="/image/zettaAgro.png"
                alt="Logo"
                width={60}
                height={60}
                className="rounded-full"
                priority
              />
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <LucideX size={24} /> : <LucideMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Slide-in from Left */}
      <div
        className={`fixed top-[80px] left-0 w-full md:hidden bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white shadow-lg transform transition-transform duration-300 ease-in-out px-4 py-6 space-y-4 rounded-r-2xl z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-2 px-3 py-2 rounded transition ${
              pathname === item.href
                ? "text-black"
                : "hover:text-black hover:bg-green-400"
            }`}
            onClick={() => setIsOpen(false)}
          >
            {item.icon} {item.name}
          </Link>
        ))}

        {mounted && session && session.user.role === "vendor" && (
          <Link
            href="/products/addProduct"
            className="flex items-center gap-2 px-3 py-2 rounded hover:text-black hover:bg-green-400 transition"
            onClick={() => setIsOpen(false)}
          >
            <PlusCircle size={18} /> Add Product
          </Link>
        )}

        {mounted && (
          <Link
            href="/cart"
            className="flex items-center gap-2 px-3 py-2 rounded hover:text-black hover:bg-green-400 transition"
          >
            <ShoppingCart size={24} /> Cart({cartItems.length})
          </Link>
        )}

        {/* Mobile Currency */}
        <div className="relative px-4" ref={mobileCurrencyRef}>
          <button
            className="flex items-center gap-1 px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition"
            onClick={() => setShowMobileCurrency(!showMobileCurrency)}
          >
            <Settings size={18} /> {currency}
          </button>
          {showMobileCurrency && (
            <div className="absolute left-0 mt-2 w-32 bg-white rounded shadow-lg text-black z-50">
              {["BDT", "USD"].map((cur) => (
                <button
                  key={cur}
                  className={`block w-full text-left px-4 py-2 hover:bg-green-100 ${
                    cur === currency ? "font-bold" : ""
                  }`}
                  onClick={() => handleCurrencyChange(cur)}
                >
                  {cur}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Login/Logout */}
        <div className="flex space-x-2 px-4">
          {!session ? (
            <Link
              href="/login"
              className="flex items-center gap-1 px-6 py-2 border border-white rounded hover:bg-white hover:text-black transition w-auto"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={() => {
                signOut();
                setIsOpen(false);
              }}
              className="flex items-center gap-1 px-5 py-2 bg-white text-black rounded hover:bg-green-900 transition w-auto"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
