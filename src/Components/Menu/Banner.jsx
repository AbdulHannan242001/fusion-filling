"use client";

import React from "react";
import Image from "next/image";
import menuHero from "../../../public/assets/menuHero.jpg";
import Button from "@/globalComponents/Button";

const Banner = () => {
  return (
    <main className="relative min-h-[70dvh] md:min-h-screen w-full mt-[30px]">
      <Image
        src={menuHero}
        alt="Fusion Filling Banner"
        fill
        sizes="auto"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black to-transparent">
        <div className="text-center gap-[25px] text-white flex flex-col justify-center items-center">
          <h1 className="text-4xl md:text-8xl text-primary font-jaini uppercase max-w-xl">
            check out our gourmet menu
          </h1>
          <div className="mt-[5px]">
            <Button
              text="Order Now"
              onClick={() => {
                window.scrollTo({
                  top: 800,
                  behavior: "smooth",
                });
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Banner;
