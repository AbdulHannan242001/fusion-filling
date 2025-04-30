import Image from "next/image";
import React from "react";
import { useCart } from "@/context/CartContext";

const CartItem = ({ media, name, price, description, quantity }) => {
  const { updateQuantity } = useCart();
  
  return (
    <div className="w-full bg-background p-[10px]  rounded flex flex-row justify-center items-center gap-[10px] mb-2">
      <div className="hidden md:block relative h-[100px] w-[100px]">
        <Image
          src={media}
          alt={name}
          className="object-cover h-full w-full rounded"
        />
      </div>
      <div className="flex flex-col gap-[10px] flex-1">
        <div className="flex flex-row items-center justify-between">
          <p className="font-jaini text-lg md:text-2xl uppercase">{name}</p>
          <p className="font-jaini text-lg md:text-2xl text-primary">Rs {price * quantity}</p>
        </div>
        <p className="text-xs font-light">{description}</p>
        <div className="flex flex-row justify-center items-center border border-primary rounded w-fit ml-auto">
          <button
            onClick={() => updateQuantity(name, quantity - 1)}
            type="button"
            className="bg-primary text-white px-[10px] cursor-pointer"
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => updateQuantity(name, Number(e.target.value))}
            disabled
            className="max-w-[60px] text-center text-white bg-transparent border-none ring-0 text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <button
            onClick={() => updateQuantity(name, quantity + 1)}
            type="button"
            className="bg-primary text-white px-[10px] cursor-pointer"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;