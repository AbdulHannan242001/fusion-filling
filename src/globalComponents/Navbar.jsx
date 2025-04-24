"use client";

import Image from "next/image";
import React from "react";
import logo from "../../public/assets/logo.png";
import { FaFacebook } from "react-icons/fa";
import { TbBrandWhatsappFilled, TbBrandInstagram, TbPhoneFilled, TbMail, TbShoppingCart } from "react-icons/tb";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const { setIsCartOpen, cartItems } = useCart();

  return (
    <main className="h-auto w-full bg-primary/10 backdrop-blur-sm">
      <div className="w-full bg-foreground flex justify-between items-center px-[30px] py-1">
        <div className="font-jaini flex flex-row gap-[20px]">
          <p className="flex flex-row gap-[5px] items-center justify-center">
            <TbPhoneFilled size={20} className="text-primary" />
            CALL US
          </p>
          <p>+92 370 8259 370</p>
        </div>
        <div className="flex flex-row gap-[15px] text-gray-300">
          <FaFacebook size={24} />
          <TbBrandWhatsappFilled size={24} />
          <TbBrandInstagram size={24} />
        </div>
        <div className="font-jaini flex flex-row gap-[20px]">
          <p className="flex flex-row gap-[5px] items-center justify-center">
            <TbMail size={20} className="text-primary" />
            EMAIL US
          </p>
          <p>fusionfillings@gmail.com</p>
        </div>
      </div>
      <div className="flex flex-row justify-center items-center gap-[30px]">
        <Link href="/" className="font-jaini text-2xl">Home</Link>
        <Link href="/menu" className="font-jaini text-2xl">Menu</Link>
        <div className="h-[100px] w-[100px]">
          <Image src={logo} alt="logo" width={100} height={100} />
        </div>
        <Link href="/about" className="font-jaini text-2xl">About Us</Link>
        <button
          onClick={() => setIsCartOpen(true)}
          className="cursor-pointer relative"
        >
          <TbShoppingCart size={32} />
          {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full" />
            )}
        </button>
      </div>
    </main>
  );
};

export default Navbar;