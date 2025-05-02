"use client";
import Image from "next/image";
import React from "react";
import steamy from "../../../public/assets/steamy.jpg";
import nepali from "../../../public/assets/nepali.jpg";
import tandoori from "../../../public/assets/tandoori.jpg";
import cheesy from "../../../public/assets/cheesyDumplings.jpeg";
import periperi from "../../../public/assets/periperi.jpg";
import panFried from "../../../public/assets/panFried.jpg";
import tandooriFried from "../../../public/assets/tandooriFried.jpg";
import cheesyFried from "../../../public/assets/cheesyDumplings.jpeg";
import periperiFried from "../../../public/assets/periperiFried.jpg";
import buldakFried from "../../../public/assets/buldakFried.jpeg";
import menuBanner from "../../../public/assets/menuBanner.jpg";
import { FaStar } from "react-icons/fa";
import Button from "@/globalComponents/Button";

const MenuOverview = () => {
  const discount = 10;

  const calcDiscount = (price, discount) => {
    const discountAmount = (price * discount) / 100;
    return price + discountAmount;
  };


  const Card = ({ media, name, price, description, rating }) => {
    return (
      <div className="h-fit flex flex-col lg:flex-row border justify-center items-center gap-[5px] border-primary py-[20px] px-[10px]">
        <div className="w-[150px] h-[150px] lg:w-[120px] lg:h-[100px] rounded-full relative overflow-hidden">
          <Image
            src={media}
            alt={name || "Menu item"}
            className="object-cover h-[100%] w-[100%]"
            height={120}
            width={120}
          />
        </div>
        <div className="w-full flex flex-col gap-[5px]">
          <div className="flex flex-row justify-between items-center">
            <h2 className="text-lg lg:text-2xl font-jaini uppercase">{name}</h2>
            <h2 className="text-lg lg:text-2xl font-jaini uppercase text-primary">
              RS {calcDiscount(price, discount)}
            </h2>
          </div>
          <p className="text-xs lg:text-base font-light">{description}</p>
          <div className="flex flex-row gap-[5px]">
            {Array.from({ length: rating }).map((_, index) => (
              <FaStar
                key={index}
                className="text-primary-dark text-xs lg:text-base"
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  const steamed = [
    {
      media: steamy,
      name: "Steamy dumplings",
      price: 450,
      description:
        "Classic steamed dumplings filled with juicy chicken or veggies, served fresh with red signature sauce.",
      rating: 5,
    },
    {
      media: nepali,
      name: "nepali dumplings",
      price: 450,
      description:
        "Flavor twist you did not see coming. Nepali style hits different.",
      rating: 5,
    },
    {
      media: tandoori,
      name: "tandoori dumplings",
      price: 600,
      description:
        "Juicy dumplings with soft texture and mild tandoori spices — perfect for desi cravings.",
      rating: 5,
    },
    {
      media: cheesy,
      name: "Cheesy dumplings",
      price: 600,
      description:
        "Soft dumplings loaded with melted cheese — creamy and comforting in every bite.",
      rating: 5,
    },
    {
      media: periperi,
      name: "Peri Peri dumplings",
      price: 600,
      description: "Tangy and fiery — for those who love a spicy kick.",
      rating: 5,
    },
  ];

  const fried = [
    {
      media: panFried,
      name: "Pan Fried dumplings",
      price: 500,
      description:
        "Pan-fried for a crispy texture and juicy center. The perfect combo of crunch and softness.",
      rating: 5,
    },
    {
      media: tandooriFried,
      name: "tandoori dumplings",
      price: 650,
      description:
        "Pan fried, Juicy dumplings with mild tandoori spices — perfect for desi cravings.",
      rating: 5,
    },
    {
      media: cheesyFried,
      name: "Cheesy dumplings",
      price: 650,
      description:
        "Our richest dumplings! Cheese-filled, fried golden-brown, and super indulgent.",
      rating: 5,
    },
    {
      media: periperiFried,
      name: "Peri Peri dumplings",
      price: 650,
      description:
        "Golden crispy dumplings filled with bold peri peri flavor — a spicy street-style twist.",
      rating: 5,
    },
    {
      media: buldakFried,
      name: "buldak dumplings",
      price: 850,
      description:
        "Spicy, crispy, and oh-so-satisfying. Buldak dumplings, In rice paper fried golden brown.",
      rating: 5,
    },
  ];

  return (
    <main className="py-[30px] lg:py-[60px] px-[10px] lg:px-[30px] flex flex-col gap-[10px]">
      <div className="w-full justify-center items-center flex flex-col">
        <h2 className="text-4xl lg:text-8xl font-damion text-primary uppercase">
          OUR MENU
        </h2>
        <p className="text-3xl lg:text-6xl font-jaini leading-none uppercase tracking-widest">
          Explore the Flavors You Love
        </p>
      </div>
      <div className=" py-[30px] justify-between items-center flex flex-col lg:flex-row gap-[30px] h-full">
        <div className="w-full lg:w-4/12 h-full">
          <h2 className="uppercase font-jaini text-2xl lg:text-4xl">
            steamed dumplings
          </h2>
          <div>
            {steamed.map((item, index) => (
              <Card
                key={index}
                media={item.media}
                name={item.name}
                price={item.price}
                description={item.description}
                rating={item.rating}
              />
            ))}
          </div>
        </div>
        <div className="w-full lg:w-3/12 h-full rounded-full border-2 border-primary relative overflow-hidden">
          <Image
            src={menuBanner}
            alt="dumpling"
            width={500}
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full lg:w-4/12 h-full">
          <h2 className="uppercase font-jaini text-2xl lg:text-4xl">
            fried dumplings
          </h2>
          <div className="">
            {fried.map((item, index) => (
              <Card
                key={index}
                media={item.media}
                name={item.name}
                price={item.price}
                description={item.description}
                rating={item.rating}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="w-fit mx-auto pt-[30px] lg:pt-[60px]">
        <Button text={"See full menu"} href={"/menu"} />
      </div>
    </main>
  );
};

export default MenuOverview;
