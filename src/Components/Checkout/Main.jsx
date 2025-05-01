"use client";

import React, { useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import CartItem from "../../globalComponents/CartItem";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { TbTransferIn } from "react-icons/tb";

const Main = () => {
  const { cartItems, deliveryFee, canOrder } = useCart();
  const form = useRef();
  const [errors, setErrors] = useState({
    user_name: "",
    user_phone: "",
    user_email: "",
    user_address: "",
  });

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

  const validateForm = (formData) => {
    const newErrors = {
      user_name: "",
      user_phone: "",
      user_email: "",
      user_address: "",
    };
    let isValid = true;

    // Name validation
    if (!formData.user_name.trim()) {
      newErrors.user_name = "Name is required";
      isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(formData.user_name)) {
      newErrors.user_name = "Name must contain only letters and spaces";
      isValid = false;
    }

    // Phone validation
    const phoneDigits = formData.user_phone.replace(/\D/g, "");
    if (!phoneDigits.startsWith("03")) {
      newErrors.user_phone = "Phone number must start with 03";
      isValid = false;
    } else if (phoneDigits.length !== 11) {
      newErrors.user_phone =
        "Phone number must be 11 digits (e.g., 0312-3456789)";
      isValid = false;
    }

    // Email validation
    if (!formData.user_email.trim()) {
      newErrors.user_email = "Email is required";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.user_email)) {
      newErrors.user_email = "Invalid email format";
      isValid = false;
    }

    // Address validation
    if (!formData.user_address.trim()) {
      newErrors.user_address = "Address is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    e.target.value = formatted;
    const error = validateForm({
      ...form.current,
      user_phone: formatted,
    }).user_phone;
    setErrors((prev) => ({ ...prev, user_phone: error }));
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const formData = {
      user_name: form.current.user_name.value,
      user_phone: form.current.user_phone.value,
      user_email: form.current.user_email.value,
      user_address: form.current.user_address.value,
    };

    if (!validateForm(formData)) {
      toast.warning("Please fix the form errors before submitting");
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
        () => {
          toast.success("Order placed successfully! We will contact you soon.");
          form.current.reset();
          setErrors({
            user_name: "",
            user_phone: "",
            user_email: "",
            user_address: "",
          });
        },
        (error) => {
          console.error(error.text);
          toast.warning("Failed to place the order. Please try again.");
        }
      );
  };

  return (
    <div className="py-[30px] lg:py-[60px] px-[10px] lg:px-[30px] min-h-[90vh] mt-[10vh]">
      <form
        ref={form}
        onSubmit={sendEmail}
        className="flex flex-col lg:flex-row justify-center items-stretch gap-[30px] lg:gap-[60px] h-full"
      >
        <div className="flex flex-col gap-[10px] md:gap-[30px] bg-foreground p-[10px] md:p-[30px] w-full lg:w-8/12">
          <p className="text-2xl lg:text-4xl font-jaini text-primary uppercase">
            personal details
          </p>
          <div className="flex flex-col gap-[30px] bg-background p-[10px] shadow-black/50 shadow-lg rounded">
            <div className="flex flex-col gap-[30px] lg:flex-row items-center">
              <div className="w-full">
                <input
                  type="text"
                  name="user_name"
                  placeholder="Name *"
                  className={`w-full border ${errors.user_name ? "border-red-500" : "border-white/40"
                    } rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm`}
                />
                {errors.user_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.user_name}
                  </p>
                )}
              </div>
              <div className="w-full">
                <input
                  type="tel"
                  name="user_phone"
                  placeholder="03XX-XXXXXXX *"
                  required
                  onChange={handlePhoneChange}
                  className={`w-full border ${errors.user_phone ? "border-red-500" : "border-white/40"
                    } rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm`}
                  maxLength={12}
                  pattern="\d{4}-\d{7}"
                />
                {errors.user_phone && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.user_phone}
                  </p>
                )}
              </div>
              <div className="w-full">
                <input
                  type="email"
                  name="user_email"
                  placeholder="Email *"
                  className={`w-full border ${errors.user_email ? "border-red-500" : "border-white/40"
                    } rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm`}
                />
                {errors.user_email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.user_email}
                  </p>
                )}
              </div>
            </div>
            <div>
              <input
                type="text"
                name="user_address"
                placeholder="House no 00, Street number, Area *"
                required
                className={`w-full border ${errors.user_address ? "border-red-500" : "border-white/40"
                  } rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm`}
              />
              {errors.user_address && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.user_address}
                </p>
              )}
            </div>
          </div>
          <p className="text-2xl lg:text-4xl font-jaini text-primary uppercase">
            Special Instructions (if any)
          </p>
          <div className="flex flex-col gap-[30px] bg-background p-[10px] shadow-black/50 shadow-lg rounded">
            <div>
              <textarea
                type="text"
                name="user_instructions"
                placeholder="Enter your special instructions here"
                className={`w-full border ${errors.user_instructions
                  ? "border-red-500"
                  : "border-white/40"
                  } rounded-md text-gray-400 bg-foreground p-2 ring-0 text-xs md:text-sm`}
              />
              {errors.user_instructions && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.user_instructions}
                </p>
              )}
            </div>
          </div>
          <p className="text-2xl lg:text-4xl font-jaini text-primary uppercase">
            Payment Method
          </p>
          <div className="flex flex-col gap-[10px] bg-background p-[10px] shadow-black/50 shadow-lg rounded">
            <div className="p-[10px] rounded-md border border-primary bg-foreground w-fit">
              <p className="flex flex-row items-center gap-[10px] text-sm">
                {" "}
                <span>
                  <TbTransferIn size={20} className="text-primary" />
                </span>{" "}
                Bank Transfer
              </p>
            </div>
            <p className="text-xs md:text-sm">Account details will be shared on confirmation</p>
          </div>
        </div>

        <div className="flex flex-col gap-[10px] md:gap-[30px] bg-foreground p-[10px] md:p-[30px] w-full lg:w-4/12">
          <div className="max-h-[calc(100vh-300px)] overflow-y-auto">
            <div className="flex-1">
              {cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <CartItem key={index} {...item} />
                ))
              ) : (
                <p className="text-gray-400 text-center">Your cart is empty</p>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex flex-row items-center justify-between w-full">
              <p className="text-xs md:text-sm">Sub-Total</p>
              <p className="text-xs md:text-sm">Rs. {subtotal}</p>
            </div>
            <div className="flex flex-row items-center justify-between w-full">
              <p className="text-xs md:text-sm">Delivery Fee</p>
              <p className="text-xs md:text-sm">Rs. {deliveryFee}</p>
            </div>
            <div className="border-t border-white/40 flex flex-row items-center justify-between w-full">
              <p className="py-2 text-xs md:text-sm font-semibold">
                Grand Total
              </p>
              <p className="text-xs md:text-sm">Rs. {grandTotal}</p>
            </div>
            <button type="submit" disabled={!canOrder} className="disabled:opacity-50 disabled:cursor-not-allowed w-full py-2 font-jaini text-primary text-2xl border border-primary hover:bg-primary hover:text-white rounded-md cursor-pointer transition-colors duration-300 ease-in">Place Order</button>
            {!canOrder && (
              <p className="text-red-500 text-xs text-center">
                Sorry, we are not accepting orders from your location at this time.
              </p>
            )}
          </div>
          <textarea
            name="order_summary"
            defaultValue={cartItems
              .map(
                (item) =>
                  `${item.name} x${item.quantity} - Rs.${item.price * item.quantity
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
        </div>
      </form>
    </div>
  );
};

export default Main;
