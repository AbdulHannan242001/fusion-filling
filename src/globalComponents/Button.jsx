"use client";

import React from "react";
import Link from "next/link";

const Button = ({ text, onClick, href }) => {
  const classes =
    "cursor-pointer border border-primary font-jaini flex items-center justify-center uppercase text-primary px-4 py-0.5 text-xl md:text-3xl rounded-lg hover:bg-primary-dark hover:text-white transition duration-300 ease-in-out";

  if (href) {
    return (
      <Link href={href} passHref>
        <div className={classes}>
          {text}
        </div>
      </Link>
    );
  }

  return (
    <div onClick={onClick} className={classes}>
      {text}
    </div>
  );
};

export default Button;
