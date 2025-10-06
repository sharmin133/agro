"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import productsData from "../../data/products.json";
import toast, { Toaster } from "react-hot-toast";

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = productsData.find((p) => p.id.toString() === id);

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <p className="text-green-700 text-xl font-semibold">Product not found!</p>
        <Link href="/shop" className="ml-4 text-blue-600 underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    try {
      // TODO: Add actual add-to-cart logic (context, redux, localStorage)
      toast.success(`Added ${quantity} ${product.name}(s) to cart!`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to add product to cart.");
    }
  };

  return (
    <section className="w-full min-h-screen bg-yellow-50 py-12">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="max-w-4xl mx-auto px-6 bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-green-700 mb-6">{product.name}</h1>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Product Image */}
          <div className="relative w-full md:w-1/2 h-80 md:h-96">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover object-center rounded-lg"
            />
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 flex flex-col gap-4">
            <p className="text-green-800 font-bold text-xl">${product.price}</p>

            {/* Rating */}
            <div className="flex text-yellow-400">
              {Array.from({ length: product.rating }, (_, i) => (
                <FaStar key={i} />
              ))}
              {Array.from({ length: 5 - product.rating }, (_, i) => (
                <FaStar key={i + product.rating} className="text-gray-300" />
              ))}
            </div>

            <p className="text-gray-600">Category: {product.category}</p>
            <p className="text-gray-700 mt-4">{product.description}</p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mt-4">
              <span className="font-semibold">Quantity:</span>
              <button
                onClick={decreaseQuantity}
                className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-yellow-400 hover:text-green-800 transition"
              >
                -
              </button>
              <span className="px-3 py-1 border rounded-md">{quantity}</span>
              <button
                onClick={increaseQuantity}
                className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-yellow-400 hover:text-green-800 transition"
              >
                +
              </button>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="mt-6 bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-yellow-400 hover:text-green-800 transition"
            >
              Add to Cart
            </button>

            <Link
              href="/shop"
              className="mt-4 inline-block text-blue-600 underline"
            >
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetailPage;
