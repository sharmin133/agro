"use client";

import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";

import productsData from "../data/products.json";

interface Product {
      id: number;
  name: string;
  price: number;
  rating: number;
  category: string;
  image: string;
}

const FeaturedProduct = () => {
  const featuredProducts: Product[] = productsData.slice(0, 8); 

  return (
    <section className="w-full bg-green-50 py-12">
      <div className=" mx-24 px-6">
        <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <div key={index} className="bg-white shadow-lg rounded-xl overflow-hidden flex flex-col">
              <div className="relative w-full h-48">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover object-center"
                />
              </div>

              <div className="p-4 flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-green-700">{product.name}</h3>
                <p className="text-green-800 font-bold">${product.price}</p>

                <div className="flex text-yellow-400">
                  {Array.from({ length: product.rating }, (_, i) => (
                    <FaStar key={i} />
                  ))}
                  {Array.from({ length: 5 - product.rating }, (_, i) => (
                    <FaStar key={i + product.rating} className="text-gray-300" />
                  ))}
                </div>

                 <Link
                    href={`/shop/${product.id}`} // <-- goes to [id]/page.tsx
                    className="mt-2 inline-block bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-yellow-400 hover:text-green-800 transition text-center"
                  >
                    More Details 
                  </Link>
                
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/shop"
            className="inline-block bg-green-700 text-white py-3 px-6 rounded-lg shadow-md hover:bg-yellow-400 hover:text-green-800 transition font-semibold"
          >
            See All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProduct;
