"use client";

import React, { useRef, useState } from "react";
import { TbX } from "react-icons/tb";
import { useCart } from "@/context/CartContext";
import CartItem from "./CartItem";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";

const Cart = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    setCartItems,
    deliveryFee,
    canOrder,
  } = useCart();
  const form = useRef();
  const [phoneError, setPhoneError] = useState("");

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const grandTotal = subtotal + deliveryFee;

  const formatPhoneNumber = (value) => {
    const digits = value.replace(/\D/g, "");
    if (!digits.startsWith("03")) return digits;
    if (digits.length <= 4) return digits;
    return `${digits.slice(0, 4)}-${digits.slice(4, 11)}`;
  };

  const validatePhoneNumber = (value) => {
    const digits = value.replace(/\D/g, "");
    if (!digits.startsWith("03")) {
      return "Phone number must start with 03";
    }
    if (digits.length !== 11) {
      return "Phone number must be 11 digits (e.g., 0312-3456789)";
    }
    return "";
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    e.target.value = formatted;
    const error = validatePhoneNumber(formatted);
    setPhoneError(error);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const phoneInput = form.current.user_phone.value;
    const error = validatePhoneNumber(phoneInput);
    if (error) {
      setPhoneError(error);
      toast.warning("Please enter a valid phone number");
      return;
    }

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          toast.success("Application submitted successfully!");
          form.current.reset();
          setIsCartOpen(false);
          setCartItems([]);
          setPhoneError("");
        },
        (error) => {
          console.error(error.text);
          toast.warning("Failed to submit the application. Please try again.");
        }
      );
  };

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

        <form
          ref={form}
          onSubmit={sendEmail}
          className="flex flex-col h-[calc(100vh-50px)] w-full py-[10px] gap-[10px]"
        >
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
            <div className="relative">
              <input
                type="tel"
                name="user_phone"
                placeholder="03XX-XXXXXXX *"
                required
                onChange={handlePhoneChange}
                className={`w-full border ${
                  phoneError ? "border-red-500" : "border-primary"
                } rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm`}
                maxLength={12}
                pattern="\d{4}-\d{7}"
              />
              {phoneError && (
                <p className="text-red-500 text-xs mt-1">{phoneError}</p>
              )}
            </div>
            <input
              type="text"
              name="user_address"
              placeholder="House no 00, Street number, Area *"
              required
              className="w-full border border-primary rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm"
            />

            <textarea
              name="order_summary"
              defaultValue={cartItems
                .map(
                  (item) =>
                    `${item.name} x${item.quantity} - Rs.${
                      item.price * item.quantity
                    }`
                )
                .join("\n")}
              hidden
            />
            <input
              type="text"
              name="grand_total"
              defaultValue={`Rs. ${grandTotal}`}
              hidden
            />

            <div className="flex flex-col items-center justify-center w-full gap-2">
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
            </div>

            {!canOrder && (
              <p className="w-full text-center text-xs text-red-500">
                Orders are not accepted at this time for your selected location.
              </p>
            )}

            <p className="w-full text-center text-xs text-gray-400">
              Currently, we are not accepting online payments
            </p>

            <button
              className={`cursor-pointer w-full flex flex-row items-center justify-center bg-primary text-white font-jaini py-2 rounded-md transition-colors ${
                canOrder
                  ? "hover:bg-primary-dark"
                  : "opacity-50 cursor-not-allowed"
              }`}
              aria-label="Proceed to checkout"
              type="submit"
              disabled={!canOrder}
            >
              Check Out
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default Cart;