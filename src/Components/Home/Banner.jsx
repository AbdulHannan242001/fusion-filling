'use client';

import React from "react";
import Image from "next/image";
import bannerHome from "../../../public/assets/bannerHome.jpg";
import Button from "@/globalComponents/Button";

const Banner = () => {
  return (
    <main className="relative min-h-[70dvh] md:min-h-screen w-full md:mt-[30px]">
      <Image
        src={bannerHome}
        alt="Fusion Filling Banner"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
        <div className="text-center gap-[25px] text-white flex flex-col justify-center items-center">
          <h1 className="text-4xl md:text-8xl text-primary font-jaini uppercase">
            Delicious Dumplings, Full of Flavor
          </h1>
          <p className="text-sm md:text-lg max-w-lg">
            Welcome to Fusion Fillings — where every dumpling is made fresh with
            love and great ingredients. Taste the perfect mix of tradition and
            creativity in every bite.
          </p>
          <div className="mt-[5px]">
            <Button text="Order Now" href={"/menu"} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Banner;
