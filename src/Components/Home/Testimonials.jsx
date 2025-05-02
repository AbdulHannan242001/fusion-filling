"use client";
import Image from "next/image";
import React from "react";
import testimonials from "../../../public/assets/testimonials.jpg";
import Slider from "@/globalComponents/Slider";

const Testimonials = () => {
  return (
    <main className="relative h-[60dvh]">
      <div className="h-[60dvh] overflow-hidden">
        <Image src={testimonials} alt="testimonials" className="h-full w-full object-cover object-center" />
      </div>
      <div className="absolute top-0 left-0 right-0 bottom-0 bg-zinc-950/80 flex flex-col items-center justify-center px-[10px] md:px-[30px] py-[30px] md:py-[60px]">
        <div className="flex flex-col text-center">
          <h2 className="uppercase text-primary font-damion text-2xl md:text-4xl">
            testimonials
          </h2>
          <h2 className="text-4xl md:text-6xl uppercase tracking-widest font-jaini text-white">
            Words from customers
          </h2>
        </div>
        <Slider />
      </div>
    </main>
  );
};

export default Testimonials;
