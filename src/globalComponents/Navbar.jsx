"use client";

import Image from "next/image";
import React from "react";
import logo from "../../public/assets/logo.png";
import { TbPhoneFilled, TbMail, TbShoppingCart } from "react-icons/tb";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const { setIsCartOpen, cartItems } = useCart();

  return (
    <main className="h-auto w-full bg-background/10 backdrop-blur-sm">
      <div className="w-full bg-foreground md:flex justify-between items-center px-[30px] py-1">
        <div className="font-jaini hidden lg:flex flex-row gap-[20px] lg:w-[300px]">
          <p className="flex flex-row gap-[5px] items-center justify-center text-xs md:text-base">
            <TbPhoneFilled className="text-primary" />
            CALL US
          </p>
          <p className="text-xs md:text-base">+92 370 8259 370</p>
        </div>
        <div className="flex flex-row gap-[15px] text-gray-300 flex-1 justify-center items-center textbase">
          <p className="text-xs md:text-base"> weekdays 9:00am to 7:00pm | weekends 9:00am to 8:00pm </p>
        </div>
        <div className="font-jaini hidden lg:flex flex-row gap-[20px] lg:w-[300px]">
          <p className="flex flex-row gap-[5px] items-center justify-center text-xs md:text-base md:ml-auto">
            <TbMail className="text-primary" />
            EMAIL US
          </p>
          <p className="text-xs md:text-base">fusionfillings@gmail.com</p>
        </div>
      </div>
      <div className="flex flex-row justify-center items-center gap-[30px] px-[10px]">
        <Link href="/" className="font-jaini text-lg md:text-2xl">Home</Link>
        <Link href="/menu" className="font-jaini text-lg md:text-2xl">Menu</Link>
        <div className="md:block hidden h-[100px] w-[100px]">
          <Image src={logo} alt="logo" width={100} height={100} />
        </div>
        <div className="md:hidden block h-[50px] w-[50px]">
          <Image src={logo} alt="logo" width={50} height={50} />
        </div>
        <Link href="/about" className="font-jaini text-lg md:text-2xl">About</Link>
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