import React from "react";
import logo from "../../public/assets/logo.png";
import { FaFacebook } from "react-icons/fa";
import { TbBrandInstagram, TbPhoneFilled, TbMail } from "react-icons/tb";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <main className="bg-background px-[30px] flex flex-col">
      <div className="border-b border-primary-dark flex flex-col md:flex-row pb-[30px] pt-[10px]">
        <div className="w-full md:w-4/12 flex flex-col gap-[10px]">
          <Image src={logo} alt="logo" width={150} height={150} />
          <p className="font-inter font-light text-sm max-w-[350px] leading-normal">
            Home-style dumplings made with love, fresh ingredients, and bold
            flavors — straight from our kitchen to yours!
          </p>
        </div>
        <div className="w-full md:w-8/12 flex flex-col md:flex-row justify-between items-start gap-[30px] pt-[20px]">
          <div className="w-fit flex flex-col gap-[10px]">
            <h3 className="text-2xl text-primary font-jaini uppercase">
              Follow Us On
            </h3>
            <div className="flex flex-row gap-[15px] text-gray-300">
              <a
                href="https://www.facebook.com/profile.php?id=61566733630907"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://www.instagram.com/fusionfillings/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <TbBrandInstagram size={24} />
              </a>
            </div>
          </div>
          <div className="w-fit flex flex-col gap-[10px]">
            <h3 className="text-2xl text-primary font-jaini uppercase">
              Quick Links
            </h3>
            <ul className="list-disc text-sm ml-5">
              <li className="">
                <Link href="/">Home</Link>
              </li>
              <li className="">
                <Link href="/menu">Menu</Link>
              </li>
              {/* <li className="">
                <Link href="/about">About</Link>
              </li> */}
            </ul>
          </div>
          <div className="w-fit flex flex-col gap-[10px]">
            <h3 className="text-2xl text-primary font-jaini uppercase">
              Get In Touch
            </h3>
            <div className="text-sm flex flex-col gap-[5px] ">
              <p className="flex flex-row gap-[10px]">
                <span>
                  {" "}
                  <TbPhoneFilled size={20} />{" "}
                </span>
                +92 370 8259 370
              </p>
              <p className="flex flex-row gap-[10px]">
                {" "}
                <span>
                  {" "}
                  <TbMail size={20} />{" "}
                </span>
                fusionfillings@gmail.com
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-[10px] gap-1">
        <p className="text-xs text-gray-300">© 2025 Fusion Fillings. </p>
        <p className="text-xs">Taste the love in every bite!</p>
      </div>
      <div className="flex items-center justify-center pb-[10px] gap-1 text-xs text-gray-300">
        Powered by{" "}
        <a href="https://www.saskasolutions.com/" target="_blank" rel="noopener noreferrer" className="underline text-sky-400">
          {" "}
          SASKA Solutions{" "}
        </a>
      </div>
    </main>
  );
};

export default Footer;
