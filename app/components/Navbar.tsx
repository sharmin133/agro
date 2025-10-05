"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { FiShoppingCart, FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-600 shadow-md">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo Left */}
          <div className="flex-shrink-0">
            <Link href="/">
              <Image src="/image/logo.png" alt="Logo" width={80} height={80} />
            </Link>
          </div>

          {/* Menu Links Center */}
          <div className="hidden md:flex space-x-6 items-center text-white mx-auto">
            <Link href="/" className="hover:text-yellow-400">Home</Link>
            <Link href="/about" className="hover:text-yellow-400">About Us</Link>
            <Link href="/products" className="hover:text-yellow-400">Products</Link>
            <Link href="/shop" className="hover:text-yellow-400">Shop</Link>
            <Link href="/contact" className="hover:text-yellow-400">Contact</Link>
            <Link href="/cart" className="btn btn-ghost btn-circle text-white hover:bg-yellow-100 hover:text-green-600">
              <FiShoppingCart size={20} />
            </Link>
          </div>

          {/* Login/Register Right */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              href="/login" 
              className="px-4 py-2 border border-white text-white rounded hover:bg-white hover:text-green-600 transition"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              className="px-4 py-2 bg-yellow-400 text-green-600 rounded hover:bg-yellow-300 transition"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-600 px-2 pt-2 pb-4 space-y-1 text-white">
          <Link href="/" className="block px-2 py-1 hover:bg-yellow-400 hover:text-green-600 rounded">Home</Link>
          <Link href="/about" className="block px-2 py-1 hover:bg-yellow-400 hover:text-green-600 rounded">About Us</Link>
          <Link href="/products" className="block px-2 py-1 hover:bg-yellow-400 hover:text-green-600 rounded">Products</Link>
          <Link href="/shop" className="block px-2 py-1 hover:bg-yellow-400 hover:text-green-600 rounded">Shop</Link>
          <Link href="/contact" className="block px-2 py-1 hover:bg-yellow-400 hover:text-green-600 rounded">Contact</Link>
          <Link href="/cart" className=" px-2 py-1 hover:bg-yellow-400 hover:text-green-600 rounded flex items-center gap-2">
            <FiShoppingCart /> Cart
          </Link>
          <Link href="/login" className="block px-2 py-1 border border-white rounded hover:bg-white hover:text-green-600">Login</Link>
          <Link href="/register" className="block px-2 py-1 bg-yellow-400 text-green-600 rounded hover:bg-yellow-300">Register</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

