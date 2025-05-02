import React from "react";
import steamy from "../../../public/assets/steamy.jpg";
import nepali from "../../../public/assets/nepali.jpg";
import tandoori from "../../../public/assets/tandoori.jpg";
import cheesy from "../../../public/assets/cheesyDumplings.jpeg";
import periperi from "../../../public/assets/periperi.jpg";
import buldak from "../../../public/assets/buldak.jpeg";
import panFried from "../../../public/assets/panFried.jpg";
import tandooriFried from "../../../public/assets/tandooriFried.jpg";
import cheesyFried from "../../../public/assets/cheesyDumplings.jpeg";
import periperiFried from "../../../public/assets/periperiFried.jpg";
import buldakFried from "../../../public/assets/buldakFried.jpeg";
import box9 from "../../../public/assets/box9.jpg";
import box12 from "../../../public/assets/box12.jpg";
import red from "../../../public/assets/red.jpg";
import soy from "../../../public/assets/soy.jpg";
import chilli from "../../../public/assets/chilli.jpg";
import tandooriDumplings from "../../../public/assets/tandooriDumplings.jpeg";
import ItemCard from "./ItemCard";

const List = () => {
  const steamed = [
    {
      media: steamy,
      name: "Steamy dumplings",
      price: 450,
      discountPerc: 10,
      portion: true,
      description:
        "Classic steamed dumplings filled with juicy chicken or veggies, served fresh with red signature sauce.",
    },
    {
      media: nepali,
      name: "nepali dumplings",
      price: 450,
      discountPerc: 10,
      portion: true,
      description:
        "Flavor twist you did not see coming. Nepali style hits different.",
    },
    {
      media: tandoori,
      name: "tandoori dumplings",
      price: 600,
      discountPerc: 10,
      portion: true,
      description:
        "Juicy dumplings with soft texture and mild tandoori spices — perfect for desi cravings.",
    },
    {
      media: cheesy,
      name: "Cheesy dumplings",
      price: 600,
      discountPerc: 10,
      portion: true,
      description:
        "Soft dumplings loaded with melted cheese — creamy and comforting in every bite.",
    },
    {
      media: periperi,
      name: "Peri Peri dumplings",
      price: 600,
      discountPerc: 10,
      portion: true,
      description: "Tangy and fiery — for those who love a spicy kick.",
    },
    {
      media: tandooriDumplings,
      name: "Peri Peri extra spicy",
      price: 650,
      discountPerc: 10,
      portion: true,
      description:
        "Soft dumplings loaded with chicken and tossed in peri peri sauce.",
    },
    {
      media: buldak,
      name: "buldak dumplings",
      price: 650,
      discountPerc: 10,
      portion: true,
      description:
        "Cute on the outside, chaos on the inside. Classic steamed dumplings filled with juicy chicken and buldak ramen.",
    },
  ];

  const fried = [
    {
      media: panFried,
      name: "Pan Fried dumplings",
      price: 500,
      discountPerc: 10,
      portion: true,
      description:
        "Pan-fried for a crispy texture and juicy center. The perfect combo of crunch and softness.",
    },
    {
      media: tandooriFried,
      name: "tandoori dumplings",
      price: 650,
      discountPerc: 10,
      portion: true,
      description:
        "Golden crispy dumplings filled with bold tandoori flavor — a spicy street-style twist.",
    },
    {
      media: cheesyFried,
      name: "Cheesy dumplings",
      price: 650,
      discountPerc: 10,
      portion: true,
      description:
        "Our richest dumplings! Cheese-filled, fried golden-brown, and super indulgent.",
    },
    {
      media: periperiFried,
      name: "Peri Peri dumplings",
      price: 650,
      discountPerc: 10,
      portion: true,
      description:
        "Fried and tossed in our homemade peri peri sauce — spicy, crispy, and addictive.",
    },
    {
      media: buldakFried,
      name: "buldak dumplings",
      price: 850,
      discountPerc: 10,
      portion: true,
      description:
        "Our signature house special. Wrapped in rice paper, loaded with fire. Crunch, chew and burn - in the best way possible",
    },
  ];

  const box = [
    {
      media: box9,
      name: "9 piece dumplings",
      price: 870,
      discountPerc: 15,
      protion:false,
      description:
        "Taste the rainbow of flavours. The ultimate dumpling adventure, all your cravings in one box. (Flavours customization available)",
    },
    {
      media: box12,
      name: "12 piece dumplings",
      price: 1200,
      discountPerc: 15,
      protion:false,
      description:
        "Taste the rainbow of flavours. The ultimate dumpling adventure, all your cravings in one box. (Flavours customization available)",
    },
  ];

  const dipSauce = [
    {
      media: red,
      name: "red signature",
      price: 50,
      discountPerc: 0,
      protion:false,
      description:
        "Our dumpling's best friend: the bold, fiery Red Signature Sauce. Spicy, savory, and absolutely essential. ",
    },
    {
      media: soy,
      name: "Soy Dip",
      price: 50,
      discountPerc: 0,
      protion:false,
      description:
        "Simple yet powerful. our soy dip adds just the right touch of flavor to every dumpling experience.",
    },
    {
      media: chilli,
      name: "chilli oil",
      price: 50,
      discountPerc: 0,
      protion:false,
      description:
        "For those who like their dumplings with a kick. Bold, spicy, and dangerously addictive.",
    },
  ];

  return (
    <main className="py-[30px] md:py-[60px] px-[10px] md:px-[30px] flex flex-col gap-[30px] md:gap-[60px]">
      <h2 className="text-4xl md:text-6xl font-jaini uppercase text-center">
        Craving something delicious? Try one of our favorites!
      </h2>
      <div className="flex flex-col gap-[10px]">
        <h2 className="uppercase font-jaini text-2xl md:text-4xl">
          steamed dumplings
        </h2>
        <div className="flex flex-row flex-wrap lg:justify-start justify-between gap-y-[30px] lg:gap-x-[30px] xl:gap-x-[40px]">
          {steamed.map((item, index) => (
            <ItemCard
              key={index}
              media={item.media}
              name={item.name}
              price={item.price}
              discount={item.discountPerc}
              description={item.description}
              portion={item.portion}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[10px]">
        <h2 className="uppercase font-jaini text-2xl md:text-4xl">
          fried dumplings
        </h2>
        <div className="flex flex-row flex-wrap lg:justify-start justify-between gap-y-[30px] lg:gap-x-[30px] xl:gap-x-[40px]">
          {fried.map((item, index) => (
            <ItemCard
              key={index}
              media={item.media}
              name={item.name}
              price={item.price}
              discount={item.discountPerc}
              description={item.description}
              portion={item.portion}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[10px]">
        <h2 className="uppercase font-jaini text-2xl md:text-4xl">
          Box of flavors
        </h2>
        <div className="flex flex-row flex-wrap lg:justify-start justify-between gap-y-[30px] lg:gap-x-[30px] xl:gap-x-[40px]">
          {box.map((item, index) => (
            <ItemCard
              key={index}
              media={item.media}
              name={item.name}
              price={item.price}
              discount={item.discountPerc}
              description={item.description}
              portion={item.portion}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-[10px]">
        <h2 className="uppercase font-jaini text-2xl md:text-4xl">Dip Sauce</h2>
        <div className="flex flex-row flex-wrap lg:justify-start justify-between gap-y-[30px] lg:gap-x-[30px] xl:gap-x-[40px]">
          {dipSauce.map((item, index) => (
            <ItemCard
              key={index}
              media={item.media}
              name={item.name}
              price={item.price}
              discount={item.discountPerc}
              description={item.description}
              portion={item.portion}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default List;
