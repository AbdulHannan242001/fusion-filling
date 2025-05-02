"use client";

import Image from "next/image";
import React, { useState } from "react";
import { TbShoppingCart } from "react-icons/tb";
import { useCart } from "@/context/CartContext";

const ItemCard = ({ media, name, price, description, discount, portion }) => {
  const { cartItems, addToCart, updateQuantity, setIsCartOpen } = useCart();
  const itemInCart = cartItems.find((item) => item.name === name);
  const [quantity, setQuantity] = useState(
    itemInCart ? itemInCart.quantity : 1
  );

  const calcDiscount = (price, discount) => {
    const discountAmount = (price * discount) / 100;
    return price + discountAmount;
  };

  const handleAddToCart = () => {
    const initialQuantity = 1;
    setQuantity(initialQuantity);
    addToCart({ media, name, price, description }, initialQuantity);
    setIsCartOpen(true);
  };

  const handleQuantityChange = (newQuantity) => {
    setQuantity(newQuantity);
    if (itemInCart) {
      updateQuantity(name, newQuantity);
    }
  };

  return (
    <div className="w-full min-w-[280px] max-w-full md:max-w-[310px] min-h-[550px] flex flex-col bg-foreground shadow-black shadow-lg">
      <div className="relative h-3/5 w-full">
        <Image
          src={media}
          alt={name}
          fill
          sizes="auto"
          className="object-center object-cover"
        />
      </div>
      <div className="h-2/5 flex flex-col w-full px-[15px] pb-[15px]">
        {discount > 0 && (
          <div className="flex flex-row items-center justify-end gap-[10px] pt-[10px]">
            <p className="text-lg md:text-2xl font-jaini uppercase text-gray-300 rounded-full px-[10px] bg-red-500">
              {discount.toFixed(0)}% off
            </p>
            <h2 className="text-lg md:text-xl font-mono uppercase text-gray-300 line-through custom-strike-red font-semibold">
              RS {calcDiscount(price, discount)}
            </h2>
          </div>
        )}
        <div className="flex flex-row items-center justify-between mb-1">
          <h2 className="text-lg md:text-2xl font-jaini uppercase">{name}</h2>
          <h2 className="text-lg md:text-2xl font-jaini uppercase text-primary">
            RS {price}
          </h2>
        </div>
        <p className="text-xs md:text-sm font-light leading-tight">
          {description}
        </p>
        <div className="mt-auto">
          {portion && <span className="text-xs text-gray-400">Each portion contains 6 pieces *</span>}
          <button
            onClick={handleAddToCart}
            className="cursor-pointer w-full flex flex-row gap-2 items-center justify-center bg-primary hover:bg-primary-dark text-white font-jaini py-[5px] rounded"
          >
            Add to cart
            <TbShoppingCart size={20} />
          </button>
          {/* {!itemInCart ? (
            <button
              onClick={handleAddToCart}
              className="cursor-pointer w-full flex flex-row gap-2 items-center justify-center bg-primary hover:bg-primary-dark text-white font-jaini py-[5px] rounded"
            >
              Add to cart
              <TbShoppingCart size={20} />
            </button>
          ) : (
            <div className="flex flex-row justify-center items-center border border-primary rounded">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="cursor-pointer bg-primary text-white px-[15px] py-[5px]"
              >
                -
              </button>
              <input
                type="number"
                value={cartItems.find((item) => item.name === name).quantity}
                disabled
                onChange={(e) => handleQuantityChange(Number(e.target.value))}
                className="w-full text-center text-white bg-transparent p-[5px] border-none ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="cursor-pointer bg-primary text-white px-[15px] py-[5px]"
              >
                +
              </button>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
