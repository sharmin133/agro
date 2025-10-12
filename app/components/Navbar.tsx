"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { FiMenu, FiX, FiHome, FiShoppingBag, FiInfo, FiPhone, FiPlusCircle, FiShoppingCart } from "react-icons/fi";
import { FaCartShopping } from "react-icons/fa6";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();
const { cartItems } = useCart();
  const menuItems = [
    { name: "Home", href: "/", icon: <FiHome /> },
    { name: "Shop", href: "/shop", icon: <FiShoppingBag /> },
    { name: "About Us", href: "/about", icon: <FiInfo /> },
    { name: "Contact", href: "/contact", icon: <FiPhone /> },
    { name: "Add Product", href: "/products/addProduct", icon: <FiPlusCircle /> },
  ];

  return (
    <nav className="bg-gradient-to-r from-green-500 via-green-600 to-green-700 shadow-lg">
      <div className="md:mx-24 px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between ">
          {/* Desktop Layout (3-column balanced) */}
          <div className="hidden md:flex w-full items-center justify-between">
            {/* Left - Fixed width (matches right side) */}
            <div className="w-[250px]  flex justify-start">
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

            {/* Center - Menu items */}
            <div className="flex   justify-center space-x-10 text-white font-medium">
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
            </div>

            {/* Right - same width as left */}
            <div className="w-[250px]  flex items-center justify-end space-x-6">
              <Link
                href="/cart"
                className="flex items-center gap-2 text-white hover:text-black transition"
              >
                <FiShoppingCart size={24} color="black" /> ({cartItems.length})
              </Link>

              {!session ? (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-white hover:text-black transition"
                  >
                    Register
                  </Link>
                </>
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

          {/* Mobile Layout */}
          <div className="md:hidden flex w-full justify-between items-center">
            <Link href="/">
              <Image
                src="/image/logo.png"
                alt="Logo"
                width={60}
                height={60}
                className="rounded-full"
                priority
              />
            </Link>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-r from-green-500 via-green-600 to-green-700 px-4 pt-4 pb-6 space-y-3 text-white">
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
          <Link
            href="/cart"
            className="flex items-center gap-2 px-3 py-2 rounded hover:text-black hover:bg-green-400 transition"
          >
            <FaCartShopping /> Cart({cartItems.length})
          </Link>

          {!session ? (
            <>
              <Link
                href="/login"
                className="block px-3 py-2 border border-white rounded hover:bg-white hover:text-black transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="block px-3 py-2 bg-green-400 text-white rounded hover:bg-green-300 hover:text-black transition"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={() => signOut()}
              className="block w-auto px-3 py-2 bg-white text-black rounded hover:bg-green-900 transition"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
