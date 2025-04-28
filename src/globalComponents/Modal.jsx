import Image from "next/image";
import React from "react";
import logo from "../../public/assets/logo.png";
import Button from "./Button";

const Modal = ({ onClose }) => {
  return (
    <main className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-[9999]">
      <div className="p-[30px] w-fit h-fit flex flex-col items-center justify-center min-w-[500px] gap-[10px] bg-foreground absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <Image src={logo} alt="modal" width={100} height={100} />
        </div>
        <p className="font-jaini text-2xl text-primary uppercase mb-[10px]">
          Please Select your area
        </p>
        <form action="" className="flex flex-col gap-[10px]">
          <select className="p-[10px] border border-primary rounded-md bg-foreground">
            <option value="Kathmandu">Kathmandu</option>
            <option value="Lalitpur">Lalitpur</option>
          </select>
          <textarea
            name=""
            id=""
            cols="50"
            rows="2"
            className="p-[10px] border border-primary rounded-md"
            placeholder="Enter your complete address"
          ></textarea>
          <Button
            text={"Submit"}
            onClick={() => {
              onClose();
            }}
          />
        </form>
      </div>
    </main>
  );
};

export default Modal;
