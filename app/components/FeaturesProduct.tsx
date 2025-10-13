"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react"; 
import { TbCoinTaka } from "react-icons/tb";
import { PiCurrencyInrDuotone } from "react-icons/pi";
import { FaDollarSign } from "react-icons/fa";
import { useEffect, useState } from "react";
import { getProducts } from "@/app/actions/getProductActions";
import { useCurrency } from "@/app/context/CurrencyContext";

interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  image: string;
  category: {
    id: number;
    name: string;
  };
}

const FeaturedProduct = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const { currency } = useCurrency();

  // Conversion rates
  const conversionRates: Record<string, number> = {
    BDT: 1,
    USD: 0.0082,
    INR: 0.73,
  };

  const getCurrencySymbol = () => {
    if (currency === "BDT") return <TbCoinTaka />;
    if (currency === "USD") return <FaDollarSign />;
    if (currency === "INR") return <PiCurrencyInrDuotone />;
    return "";
  };

  useEffect(() => {
    const fetchProducts = async () => {
      const products = await getProducts(); 
      setFeaturedProducts(products?.slice(0, 8) || []);
    };
    fetchProducts();
  }, []);

  if (!featuredProducts.length) return null;

  return (
    <section className="w-full bg-green-50 py-12">
      <div className="mx-6 md:mx-24 px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-green-700 mb-12 text-center">
          Spotlight Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="relative bg-gradient-to-b from-white/70 to-green-50/50 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg transform transition hover:scale-105 hover:shadow-2xl"
            >
              <div className="relative w-full h-56 md:h-64">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center rounded-t-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-t-3xl"></div>
              </div>

              <div className="p-5 flex flex-col gap-3">
                <h3 className="text-lg font-bold text-black">{product.name}</h3>
                <p className="text-green-700 font-bold text-lg items-center gap-2 flex">
                  {getCurrencySymbol()}{" "}
                  {(product.price * conversionRates[currency]).toFixed(2)}
                </p>

                <div className="flex items-center gap-1">
                  {Array.from({ length: product.rating }).map((_, i) => (
                    <Star key={i} className="text-yellow-400" fill="currentColor" />
                  ))}
                  {Array.from({ length: 5 - product.rating }).map((_, i) => (
                    <Star key={i + product.rating} className="text-gray-300" />
                  ))}
                </div>

                <Link
                  href={`/shop/${product.id}`}
                  className="mt-3 inline-block bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-green-700 hover:text-black transition text-center font-semibold"
                >
                  More Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-block bg-green-700 text-black py-3 px-6 rounded-xl shadow-lg hover:bg-green-800 transition font-semibold"
          >
            See All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
