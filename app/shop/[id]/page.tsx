"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { getProductById } from "@/app/actions/getProductActions";
import { useSession } from "next-auth/react";
import { useCart } from "@/app/context/CartContext";
import { Star } from "lucide-react";
import { TbCoinTaka } from "react-icons/tb";
import { PiCurrencyInrDuotone } from "react-icons/pi";
import { FaDollarSign } from "react-icons/fa";
import { useCurrency } from "@/app/context/CurrencyContext";

interface ProductType {
  id: number;
  name: string;
  price: number;
  description: string;
  rating: number;
  image: string;
  category: { name: string };
}

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { data: session } = useSession();
  const { addToCartLocal } = useCart();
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
    const fetchProduct = async () => {
      try {
        const productData = await getProductById(Number(id));
        setProduct(productData);
      } catch (err: unknown) {
        if (err instanceof Error) toast.error(err.message);
        else toast.error("Failed to fetch product");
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

    const confirm = await Swal.fire({
      title: "Add to Cart?",
      text: `Add ${quantity} ${product.name}(s) to your cart?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity }),
      });
      const data = await res.json();

      if (res.ok) {
        addToCartLocal(data);
        Swal.fire("Added!", "Product added to cart", "success");
      } else {
        Swal.fire("Error", data.error || "Failed to add", "error");
      }
    } catch (err: unknown) {
      if (err instanceof Error) Swal.fire("Error", err.message, "error");
      else Swal.fire("Error", "Failed to add", "error");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!product)
    return (
      <div>
        <p>Product not found</p>
        <Link href="/shop">Back to Shop</Link>
      </div>
    );

  return (
   <section className="flex justify-center ">

     <div className="w-full max-w-[1920px] min-h-screen py-8 px-4 md:px-12 lg:px-24">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 flex flex-col md:flex-row gap-6">
        <div className="relative w-full md:w-1/2 h-64 sm:h-80 md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="md:w-1/2 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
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
          <p className="text-lg">Category: {product.category.name}</p>
          <p className="text-lg">{product.description}</p>

          <div className="flex items-center gap-2 mt-4">
            <button
              onClick={decreaseQuantity}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-800"
            >
              -
            </button>
            <span className="px-3 py-1 border rounded">{quantity}</span>
            <button
              onClick={increaseQuantity}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-800"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAddToCart}
            className="mt-4 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
   </section>
  );
};

export default ProductDetailPage;
