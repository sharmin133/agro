"use client";
import { useCart } from "@/app/context/CartContext";
import { useEffect } from "react";
import toast from "react-hot-toast";

const CartPage = () => {
  const { cartItems, fetchCart, setCartItems } = useCart();
  const userId = "currentUserId";

  useEffect(() => { fetchCart(userId); }, [userId]);

  const removeItem = async (id: number) => {
    await fetch("/api/cart/remove", {
      method: "DELETE",
      body: JSON.stringify({ id }),
      headers: { "Content-Type": "application/json" },
    });
    fetchCart(userId);
    toast.success("Item removed from cart");
  };

  const purchaseItems = async () => {
    await fetch("/api/cart/purchase", {
      method: "POST",
      body: JSON.stringify({ userId }),
      headers: { "Content-Type": "application/json" },
    });
    fetchCart(userId);
    toast.success("Purchase successful!");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between bg-green-50 p-4 rounded">
              <span>{item.product.name} x {item.quantity}</span>
              <div className="flex gap-2">
                <button onClick={() => removeItem(item.id)} className="bg-red-600 text-white px-2 rounded">Remove</button>
              </div>
            </div>
          ))}
          <button onClick={purchaseItems} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">Purchase</button>
        </div>
      )}
    </div>
  );
};

export default CartPage;
