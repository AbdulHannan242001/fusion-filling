'use client';

import Image from "next/image";
import React from "react";
import aboutCTA from "../../../public/assets/aboutCTA.jpg";
import Button from "@/globalComponents/Button";

const AboutCTA = () => {
  return (
    <main className="relative min-h-screen w-full">
      <Image
        src={aboutCTA}
        alt="Fusion Filling Banner"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-start bg-gradient-to-r from-black to-black/20">
        <div className="flex flex-col gap-[20px] py-[60px] px-[30px]">
          <h3 className="font-damion text-4xl text-primary text-italic uppercase tracking-widest">
            About Fusion Fillings
          </h3>
          <h1 className="text-6xl font-jaini font-semibold text-white uppercase tracking-widest">
            More Than Just Dumplings
          </h1>
          <p className="text-sm max-w-3xl">
            {" "}
            Fusion Fillings is a home-based brand born out of a love for comfort
            food and creative flavors. Every dumpling is handmade in our kitchen
            with fresh ingredients, bold spices, and a whole lot of care. From
            cheesy bites to spicy tandoori twists, our menu brings a fusion of
            taste straight from our home to yours. No shortcuts, just real food
            made with heart. Thank you for supporting small businesses and
            choosing homemade over ordinary.
          </p>
          <div className="w-fit">
            <Button text={"More"} onClick={() => {}} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default AboutCTA;
