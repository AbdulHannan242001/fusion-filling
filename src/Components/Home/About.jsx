"use client";
import React from "react";
import Image from "next/image";
import aboutMain from "../../../public/assets/aboutMain.jpg";
import aboutSmall from "../../../public/assets/aboutSmall.jpg";
import taste from "../../../public/assets/taste.svg";
import ingredients from "../../../public/assets/ingredients.svg";
import menu from "../../../public/assets/menu.svg";

const About = () => {
  return (
    <main className="py-[30px] md:py-[60px] px-[10px] md:px-[30px] flex flex-row gap-[30px] md:gap-[60px]">
      <div className="w-full md:w-5/12 bg-foreground p-[30px] flex flex-col gap-[30px] md:gap-[60px] shadow-black/30 shadow-lg">
        <div className="flex flex-col md:flex-row gap-[20px] md:gap-[40px]">
          <Image
            src={taste}
            alt="about"
            width={50}
            height={40}
            className="mt-0 md:-mt-[80px] width-auto height-auto"
          />
          <div className="flex flex-col pt-0 md:pt-[20px] gap-0 md:gap-[20px]">
            <h1 className="text-2xl md:text-4xl font-jaini text-primary uppercase">
              Authentic Taste
            </h1>
            <p className="text-xs md:text-base leading-normal max-w-[440px] font-light">
              We stay true to original recipes, so every dumpling tastes just
              like it should — rich, flavorful, and satisfying. We believe in
              keeping traditions alive with a modern touch.
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-[20px] md:gap-[40px]">
          <Image
            src={ingredients}
            alt="about"
            width={50}
            height={40}
            className="mt-0 md:-mt-[80px] width-auto height-auto"
          />
          <div className="flex flex-col pt-0 md:pt-[20px] gap-0 md:gap-[20px]">
            <h1 className="text-2xl md:text-4xl font-jaini text-primary uppercase">
              Premium ingredients
            </h1>
            <p className="text-xs md:text-base leading-normal max-w-[440px] font-light">
              From fresh vegetables to high-quality meats and spices, we never
              compromise on what goes inside our food. You can taste the quality
              in every bite.
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-[20px] md:gap-[40px]">
          <Image
            src={menu}
            alt="about"
            width={50}
            height={40}
            className="mt-0 md:-mt-[80px] width-auto height-auto"
          />
          <div className="flex flex-col pt-0 md:pt-[20px] gap-0 md:gap-[20px]">
            <h1 className="text-2xl md:text-4xl font-jaini text-primary uppercase">
              creative menu
            </h1>
            <p className="text-xs md:text-base leading-normal max-w-[440px] font-light">
              Tired of the same old flavors? Our chefs love experimenting!
              That’s why we offer a wide range — from cheesy to tandoori, from
              steamed to fried — something for every mood.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full md:w-7/12 hidden md:block relative">
        <div className="shadow-black shadow-xl relative h-full w-9/12">
          <Image
            src={aboutMain}
            alt="A plate of dumplings with red chilli"
            fill
            sizes="auto"
            className="object-cover object-center"
            priority
          />
        </div>
        <div className="absolute h-3/5 w-[300px] right-0 top-[50%] -translate-y-1/2 shadow-black shadow-xl">
          <Image
            src={aboutSmall}
            alt="A plate of dumplings with smokey screen"
            fill
            sizes="auto"
            className="object-cover object-center"
            priority
          />
        </div>
      </div>
    </main>
  );
};

export default About;
