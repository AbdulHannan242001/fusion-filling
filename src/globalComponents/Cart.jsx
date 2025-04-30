"use client";

import React from "react";
import { TbX } from "react-icons/tb";
import { useCart } from "@/context/CartContext";
import CartItem from "./CartItem";
import Button from "./Button";

const Cart = () => {
  const { cartItems, isCartOpen, setIsCartOpen, deliveryFee } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const grandTotal = subtotal + deliveryFee;

  return (
    <main
      onClick={() => setIsCartOpen(false)}
      className={`fixed top-0 left-0 w-screen h-screen bg-black/70 z-[55] transition-opacity duration-300 cursor-pointer ${
        isCartOpen ? "opacity-100 block" : "opacity-0 hidden"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`fixed top-0 h-screen bg-foreground p-4 w-full sm:w-[30vw] max-w-[90vw] transition-transform duration-300 cursor-default ${
          isCartOpen ? "right-0" : "-right-full"
        } z-[99]`}
      >
        <div className="w-full flex flex-row items-center justify-between">
          <p className="text-primary text-2xl sm:text-4xl font-jaini">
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

        <div className="flex flex-col h-[calc(100vh-50px)] w-full py-[10px] gap-[10px]">
          <div className="flex-1 overflow-y-auto">
            {cartItems.length > 0 ? (
              cartItems.map((item, index) => (
                <CartItem key={index} {...item} />
              ))
            ) : (
              <p className="text-gray-400 text-center">Your cart is empty</p>
            )}
          </div>

          <div className="flex flex-col gap-3 px-[10px] md:px-4 pb-2 md:pb-4 bg-foreground">
            <div className="flex flex-row items-center justify-between w-full">
              <p className="text-xs md:text-sm">Sub-Total</p>
              <p className="text-xs md:text-sm">Rs. {subtotal}</p>
            </div>
            <div className="flex flex-row items-center justify-between w-full">
              <p className="text-xs md:text-sm">Delivery Fee</p>
              <p className="text-xs md:text-sm">Rs. {deliveryFee}</p>
            </div>
            <div className="border-t border-primary flex flex-row items-center justify-between w-full">
              <p className="py-2 text-xs md:text-sm font-semibold">
                Grand Total
              </p>
              <p className="text-xs md:text-sm">Rs. {grandTotal}</p>
            </div>
            <Button text={"Check Out"} href={"/checkout"} onClick={() => setIsCartOpen(false)} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Cart;