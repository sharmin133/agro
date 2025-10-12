"use client";

import { useCart } from "@/app/context/CartContext";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useSession } from "next-auth/react";

const CartPage = () => {
  const { cartItems, fetchCart } = useCart();
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user?.id) {
      fetchCart(session.user.id);
    }
  }, [session?.user?.id]);

  const removeItem = async (id: number) => {
    await fetch("/api/cart/remove", {
      method: "DELETE",
      body: JSON.stringify({ id }),
      headers: { "Content-Type": "application/json" },
    });
    if (session?.user?.id) fetchCart(session.user.id);
    toast.success("Item removed from cart");
  };

  const purchaseItems = async () => {
    if (!session?.user?.id) return;
    await fetch("/api/cart/purchase", {
      method: "POST",
      body: JSON.stringify({ userId: session.user.id }),
      headers: { "Content-Type": "application/json" },
    });
    fetchCart(session.user.id);
    toast.success("Purchase successful!");
  };

  if (!session) return <p>Loading user...</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-green-200 rounded-md">
            <thead className="bg-green-100">
              <tr>
                <th className="py-2 px-4 text-left">Product</th>
                <th className="py-2 px-4 text-center">Quantity</th>
                <th className="py-2 px-4 text-right">Price</th>
                <th className="py-2 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="border-t border-green-200">
                  <td className="py-2 px-4">{item.product.name}</td>
                  <td className="py-2 px-4 text-center">{item.quantity}</td>
                  <td className="py-2 px-4 text-right">${item.product.price * item.quantity}</td>
                  <td className="py-2 px-4 text-center">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-800 transition"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-6 text-right">
            <button
              onClick={purchaseItems}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-800 transition"
            >
              Purchase
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
