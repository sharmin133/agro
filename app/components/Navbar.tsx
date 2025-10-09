"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiHome, FiShoppingBag, FiShoppingCart, FiInfo, FiPhone, FiPlusCircle } from "react-icons/fi";
import { FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: "Home", href: "/", icon: <FiHome /> },
    { name: "Shop", href: "/shop", icon: <FiShoppingBag /> },
    { name: "About Us", href: "/about", icon: <FiInfo /> },
    { name: "Contact", href: "/contact", icon: <FiPhone /> },
    { name: "Add Product", href: "/products/addProduct" , icon: <FiPlusCircle /> },
  ];


  return (
    <nav className="bg-gradient-to-r from-green-500 via-green-600 to-green-700 shadow-lg">
      <div className="md:mx-24  px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image 
                src="/image/logo.png" 
                alt="Logo" 
                width={80} 
                height={80} 
                className="rounded-full" 
              />
            </Link>
          </div>

          {/* Center Menu */}
          <div className="hidden md:flex  justify-center space-x-10 text-white font-medium">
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


          {/* Right Auth + Cart */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/cart" className="flex items-center gap-2 text-white hover:text-black transition">
              <FiShoppingCart size={32} color="black" /> 
            </Link>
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
          </div>



          {/* Mobile Menu Button */}
          <div className="md:hidden flex justify-between ">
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
                pathname === item.href ? "text-black" : "hover:text-black hover:bg-green-400"
              }`}
            >
              {item.icon} {item.name}
            </Link>
          ))}
          <Link href="/cart" className="flex items-center gap-2 px-3 py-2 rounded hover:text-black hover:bg-green-400 transition">
            <FaCartShopping /> Cart
          </Link>
          <Link href="/login" className="block px-3 py-2 border border-white rounded hover:bg-white hover:text-black transition">Login</Link>
          <Link href="/register" className="block px-3 py-2 bg-green-400 text-white rounded hover:bg-green-300 hover:text-black transition">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
