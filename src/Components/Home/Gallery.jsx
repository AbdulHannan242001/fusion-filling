"use client";
import Button from "@/globalComponents/Button";
import Image from "next/image";
import React from "react";
import steamyDumplings from "../../../public/assets/steamyDumplings.jpeg";
import cheesyDumplings from "../../../public/assets/cheesyDumplings.jpeg";
import nepaliDumplings from "../../../public/assets/nepaliDumplings.jpeg";
import tandooriDumplings from "../../../public/assets/tandooriDumplings.jpeg";

const Gallery = () => {
  return (
    <main className="flex flex-col md:flex-row items-center">
      <div className="w-full md:w-5/12 h-[50dvh] md:h-[120dvh] relative">
        <div className="absolute inset-0 bg-black/60 z-10 flex">
          <div className="p-[10px] md:p-[30px] w-full mt-auto">
            <h2 className="text-2xl md:text-4xl uppercase font-jaini mb-[20px]">
              Steamy dumplings
            </h2>
            <p className="text-xs md:text-base font-light mb-[10px] max-w-md">
              Soft, juicy, and perfectly steamed. These dumplings are simple,
              but full of flavor. Served with a delicious dipping sauce.
            </p>
            <div className="w-fit">
              <Button text="Order Now" href={"/menu"} />
            </div>
          </div>
        </div>
        <Image
          src={steamyDumplings}
          alt="Fusion Filling Banner"
          fill
          sizes="auto"
          className=""
          priority
        />
      </div>
      <div className="w-full md:w-7/12 flex flex-row  md:h-[120dvh]">
        <div className="flex flex-col md:flex-row h-auto">
          <div className="md:w-4/12 flex flex-col-reverse md:flex-col w-full">
            <div className="w-full h-full flex flex-col items-center justify-center bg-foreground py-[30px] md:h-[60dvh]">
              <h2 className="text-2xl md:text-4xl uppercase font-jaini mb-[20px]">
                cheesy dumplings
              </h2>
              <p className="text-xs md:text-base font-light text-center mb-[10px] px-[10px] md:px-[30px]">
                A dream for cheese lovers! Gooey melted cheese combined with a
                tasty filling, wrapped in a golden dumpling shell.
              </p>
              <Button text="Order Now" href={"/menu"} />
            </div>
            <div className="w-full min-h-[450px] h-full relative md:h-[60dvh]">
              <Image
                src={cheesyDumplings}
                alt="Fusion Filling Banner"
                fill
                sizes="auto"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
          <div className="md:w-4/12 flex flex-col w-full">
            <div className="w-full min-h-[450px] h-full relative md:h-[60dvh]">
              <Image
                src={tandooriDumplings}
                alt="Fusion Filling Banner"
                fill
                sizes="auto"
                className="object-cover object-center"
                priority
              />
            </div>
            <div className="w-full h-full flex flex-col items-center justify-center bg-foreground py-[30px] md:h-[60dvh]">
              <h2 className="text-2xl md:text-4xl uppercase font-jaini mb-[20px]">
                peri peri dumplings
              </h2>
              <p className="text-xs md:text-base font-light text-center mb-[10px] px-[10px] md:px-[30px]">
                A fusion of spicy peri peri sauce with a bold filling. These dumplings are spicy,
                bold, and have a unique flavor you won’t find anywhere else.
              </p>
              <Button text="Order Now" href={"/menu"} />
            </div>
          </div>
          <div className="md:w-4/12 flex flex-col-reverse md:flex-col w-full">
            <div className="w-full h-full flex flex-col items-center justify-center bg-foreground py-[30px] md:h-[60dvh]">
              <h2 className="text-2xl md:text-4xl uppercase font-jaini mb-[20px]">
                nepali dumplings
              </h2>
              <p className="text-xs md:text-base font-light text-center mb-[10px] px-[10px] md:px-[30px]">
                Inspired by street food from Nepal. They’re spicy, bold, and
                have a unique flavor you won’t find anywhere else.
              </p>
              <Button text="Order Now" href={"/menu"} />
            </div>
            <div className="w-full min-h-[450px] h-full relative md:h-[60dvh]">
              <Image
                src={nepaliDumplings}
                alt="Fusion Filling Banner"
                fill
                sizes="auto"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Gallery;
