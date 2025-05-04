"use client";

import Image from "next/image";
import React, { useState } from "react";
import logo from "../../public/assets/logo.png";
import { useCart } from "@/context/CartContext";

const Modal = ({ onClose }) => {
  const { setLocation, checkOrder, canOrder } = useCart();
  const [selectedRegion, setSelectedRegion] = useState("");
  const regions = [
    "Malir Cant",
    "Landhi",
    "Model Colony",
    "Malir",
    "Quaidabad",
    "Saadi Town",
    "Shah Latif Town",
    "Jinnah Avenue",
    "Gulzar-e-Hijri",
    "Saudabad",
    "Zaman Town",
    "Shah Faisal Colony",
    "Khokhrapar",
    "Korangi",
    "Gulberg",
    "Gulshan-e-Iqbal",
    "Gulshan-e-Johar",
    "Mehran Town",
    "Liaquatabad",
    "FB Area",
    "Azizabad",
    "Bahadurabad",
    "Bilal Colony",
    "North Nazimabad",
    "Buffer Zone",
    "PECHS",
    "Gadap Town (rural)",
    "Nazimabad",
    "SITE Area",
    "New Karachi",
    "North Karachi",
    "Clifton",
    "DHA",
    "DHA Phases 1–8",
  ];

  const handleRegionChange = (e) => {
    const region = e.target.value;
    setSelectedRegion(region);
    if (region) {
      setLocation(region);
      localStorage.setItem("selectedRegion", region); // Persist to localStorage
      checkOrder();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedRegion) {
      onClose();
    } else {
      alert("Please select a region before submitting.");
    }
  };

  return (
    <main className="h-screen w-screen fixed top-0 left-0 backdrop-blur-sm z-[9999]">
      <div className="p-[10px] rounded-lg w-fit h-fit flex flex-col items-center justify-center md:w-[500px] gap-[10px] bg-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <Image src={logo} alt="modal" width={100} height={100} />
        </div>
        <p className="font-jaini text-2xl text-primary uppercase mb-[10px]">
          Please Select your area
        </p>
        {!canOrder && selectedRegion && (
          <p className="text-red-500 text-sm text-center">
            Sorry, we are not accepting orders from {selectedRegion} at this
            time.
          </p>
        )}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-[10px] w-full"
        >
          <input
            type="text"
            value="Karachi"
            readOnly
            className="p-[10px] border border-primary rounded-md bg-foreground"
          />
          <label className="flex flex-col w-full gap-[5px]">
            <p className="pl-3"> Select your region:</p>
            <select
              value={selectedRegion}
              onChange={handleRegionChange}
              className="p-[10px] border border-primary rounded-md bg-foreground"
            >
              <option value="" disabled>
                Select a region
              </option>
              {regions.map((region, index) => (
                <option key={index} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="font-jaini uppercase px-3 py-1 hover:text-white hover:bg-primary border border-primary text-primary rounded-md text-3xl disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!selectedRegion}
          >
            Submit
          </button>
        </form>
      </div>
    </main>
  );
};

export default Modal;
