"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import toast, { Toaster } from "react-hot-toast";
import { getProductById } from "@/app/actions/getProductActions";
import { useSession } from "next-auth/react";

interface ProductType {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  image: string;
  category: { name: string };
}

interface CartUpdate {
  userId: string;
  productId: number;
  quantity: number;
}

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
const { data: session } = useSession();
  const userId = "currentUserId"; 


  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getProductById(Number(id));
        setProduct(productData);
      } catch (err: any) {
        console.error(err);
        toast.error(err.message || "Failed to fetch product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

const handleAddToCart = async () => {
  if (!product) return;

  if (!session?.user?.id) {
    toast.error("You must be logged in to add to cart");
    return;
  }

  try {
    const res = await fetch("/api/cart/add", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ productId: product.id, quantity }),
  credentials: "include", // <-- THIS IS THE KEY
});

    const data = await res.json();

    if (res.ok) {
      toast.success(`Added ${quantity} ${product.name}(s) to cart!`);
    } else {
      toast.error(data.error || "Failed to add to cart");
    }
  } catch (err: any) {
    toast.error(err.message || "Failed to add to cart");
  }
};


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-yellow-50">
        <p className="text-green-700 text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-yellow-50 px-4">
        <p className="text-green-700 text-xl font-semibold">Product not found!</p>
        <Link href="/shop" className="mt-4 text-blue-600 underline">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <section className="w-full min-h-screen bg-yellow-50 py-8 px-4 sm:px-6 md:px-12 lg:px-24">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 flex flex-col md:flex-row gap-6">
        {/* Product Image */}
        <div className="relative w-full md:w-1/2 h-64 sm:h-80 md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            
            className="object-cover object-center rounded-lg"
          />
        </div>

        {/* Product Info */}
        <div className="md:w-1/2 flex flex-col gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-green-700">{product.name}</h1>
          <p className="text-green-700 font-bold text-xl">${product.price}</p>

          {/* Rating */}
          <div className="flex items-center gap-1 text-yellow-400">
            {Array.from({ length: product.rating }).map((_, i) => (
              <FaStar key={i} />
            ))}
            {Array.from({ length: 5 - product.rating }).map((_, i) => (
              <FaStar key={i + product.rating} className="text-gray-300" />
            ))}
          </div>

          <p className="text-gray-600">Category: {product.category.name}</p>
          <p className="text-gray-700 mt-2">{product.description}</p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            <span className="font-semibold">Quantity:</span>
            <div className="flex items-center gap-2">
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
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="mt-4 sm:mt-6 bg-green-600 text-white py-2 px-4 rounded-md shadow-md hover:bg-green-800 hover:text-black transition w-full sm:w-auto"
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
    </section>
  );
};

export default ProductDetailPage;
