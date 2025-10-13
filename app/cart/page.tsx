"use client";

import { useCart } from "@/app/context/CartContext";
import { useEffect } from "react";
import Swal from "sweetalert2";
import { useSession } from "next-auth/react";
import { useCurrency } from "@/app/context/CurrencyContext";
import { TbCoinTaka } from "react-icons/tb";
import { FaDollarSign } from "react-icons/fa";
import { PiCurrencyInrDuotone } from "react-icons/pi";

const CartPage = () => {
  const { cartItems, fetchCart } = useCart();
  const { data: session } = useSession();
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

    return "";
  };

  useEffect(() => {
    if (session?.user?.id) {
      fetchCart(session.user.id);
    }
  }, [session?.user?.id]);

  const removeItem = async (id: number) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to remove this item from cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed && session?.user?.id) {
      await fetch("/api/cart/remove", {
        method: "DELETE",
        body: JSON.stringify({ id }),
        headers: { "Content-Type": "application/json" },
      });
      fetchCart(session.user.id);
      Swal.fire("Removed!", "Item removed from cart.", "success");
    }
  };

  const purchaseItems = async () => {
    if (!session?.user?.id) return;

    const result = await Swal.fire({
      title: "Confirm Purchase",
      text: "Are you sure you want to purchase these items?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, purchase!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      await fetch("/api/cart/purchase", {
        method: "POST",
        body: JSON.stringify({ userId: session.user.id }),
        headers: { "Content-Type": "application/json" },
      });
      fetchCart(session.user.id);
      Swal.fire("Success!", "Purchase completed successfully.", "success");
    }
  };

  const getItemPrice = (price: number, quantity: number) =>
    (price * quantity * conversionRates[currency]).toFixed(2);

  const getTotalPrice = () =>
    cartItems
      .reduce(
        (total, item) =>
          total + (item.product ? item.product.price * item.quantity : 0),
        0
      ) * conversionRates[currency];

  if (!session) return <p>Loading user...</p>;

  return (
    <div className="p-8 md:mx-24">
      <h1 className="text-3xl text-green-900 font-bold mb-6">Your Cart</h1>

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
                  <td className="py-2 px-4">{item.product?.name || "Unknown Product"}</td>
                  <td className="py-2 px-4 text-center">{item.quantity}</td>
                  <td className="py-2 px-4 text-right flex justify-end items-center gap-1">
                    {getCurrencySymbol()}{" "}
                    {item.product ? getItemPrice(item.product.price, item.quantity) : "0.00"}
                  </td>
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

          <div className="mt-6 text-right flex flex-col md:flex-row justify-end items-center gap-4">
            <p className="text-lg flex items-center gap-2 font-bold">
              Total: <span>{getCurrencySymbol()}</span>{" "}
              <span>{getTotalPrice().toFixed(2)}</span>
            </p>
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
