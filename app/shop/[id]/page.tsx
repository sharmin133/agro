

"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa6";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { getProductById } from "@/app/actions/getProductActions";
import { useSession } from "next-auth/react";
import { useCart } from "@/app/context/CartContext";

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

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await getProductById(Number(id));
        setProduct(productData);
      }catch (err: unknown) {
  if (err instanceof Error) {
    toast.error(err.message);
  } else {
    toast.error("Failed to fetch product");
  }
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
        addToCartLocal(data); // update cart context instantly
        Swal.fire("Added!", "Product added to cart", "success");
      } else {
        Swal.fire("Error", data.error || "Failed to add", "error");
      }
    } catch (err: unknown) {
  if (err instanceof Error) {
    Swal.fire("Error", err.message, "error");
  } else {
    Swal.fire("Error", "Failed to add", "error");
  }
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
    <section className="w-full min-h-screen py-8 px-4 md:px-12 lg:px-24">
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-10 flex flex-col md:flex-row gap-6">
        <div className="relative w-full md:w-1/2 h-64 sm:h-80 md:h-[400px] lg:h-[500px] rounded-lg  overflow-hidden">
          <Image src={product.image} alt={product.name} fill className="object-cover" />
        </div>
        <div className="md:w-1/2 flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-xl font-bold">${product.price}</p>
          <div className="flex items-center gap-1 text-yellow-400">
            {Array.from({ length: product.rating }).map((_, i) => (
              <FaStar key={i} />
            ))}
            {Array.from({ length: 5 - product.rating }).map((_, i) => (
              <FaStar key={i} className="text-gray-300" />
            ))}
          </div>
          <p>Category: {product.category.name}</p>
          <p>{product.description}</p>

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
    </section>
  );
};

export default ProductDetailPage;
