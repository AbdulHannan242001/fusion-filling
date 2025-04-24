"use client";

import React from "react";
import { TbX } from "react-icons/tb";
import { useCart } from "@/context/CartContext";
import CartItem from "./CartItem";

const Cart = () => {
  const { cartItems, isCartOpen, setIsCartOpen } = useCart();

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 50;
  const grandTotal = subtotal + deliveryFee;

  return (
    <main
      className={`fixed top-0 left-0 w-screen h-screen bg-black/70 z-[98] transition-opacity duration-300 ${
        isCartOpen ? "opacity-100 block" : "opacity-0 hidden"
      }`}
    >
      <div
        className={`fixed top-0 h-screen bg-foreground p-4 w-full sm:w-[30vw] max-w-[90vw] transition-transform duration-300 ${
          isCartOpen ? "right-0" : "-right-full"
        } z-[99]`}
      >
        <div className="w-full flex flex-row items-center justify-between">
          <p className="text-primary text-3xl sm:text-4xl font-jaini">
            Your Cart
          </p>
          <button
            onClick={() => setIsCartOpen(false)}
            className="cursor-pointer rounded-full p-1 border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-colors"
            aria-label="Close cart"
          >
            <TbX size={20} />
          </button>
        </div>
        <div className="flex flex-col h-[calc(100vh-50px)] w-full gap-[10px]">
          <div className="flex-1 overflow-y-auto px-4 py-2">
            {cartItems.length > 0 ? (
              cartItems.map((item, index) => (
                <CartItem key={index} {...item} />
              ))
            ) : (
              <p className="text-gray-400 text-center">Your cart is empty</p>
            )}
          </div>
          <div className="flex flex-col gap-3 px-4 pb-4 bg-foreground">
            <select
              name="location"
              id="location"
              className="w-full border border-primary rounded-md text-gray-400 bg-foreground p-2 ring-0 text-sm"
            >
              <option value="loc1">Location 1</option>
              <option value="loc2">Location 2</option>
              <option value="loc3">Location 3</option>
            </select>
            <input
              type="text"
              placeholder="Enter delivery address"
              className="w-full border border-primary rounded-md text-gray-400 bg-foreground p-2 ring-0 text-sm"
            />
            <div className="flex flex-col items-center justify-center w-full gap-2">
              <div className="flex flex-row items-center justify-between w-full">
                <p className="text-sm">Sub-Total</p>
                <p className="text-sm">Rs. {subtotal}</p>
              </div>
              <div className="flex flex-row items-center justify-between w-full">
                <p className="text-sm">Delivery Fee</p>
                <p className="text-sm">Rs. {deliveryFee}</p>
              </div>
              <div className="border-t border-primary flex flex-row items-center justify-between w-full">
                <p className="py-2 text-sm font-semibold">Grand Total</p>
                <p className="text-sm">Rs. {grandTotal}</p>
              </div>
            </div>
            <p className="w-full text-center text-xs text-gray-400">
              Currently, we are not accepting online payments
            </p>
            <button
              className="cursor-pointer w-full flex flex-row items-center justify-center bg-primary hover:bg-primary-dark text-white font-jaini py-2 rounded-md transition-colors"
              aria-label="Proceed to checkout"
            >
              Check Out
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;