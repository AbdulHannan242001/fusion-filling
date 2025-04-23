import React from "react";

const Button = ({ text, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer border border-primary font-jaini flex items-center justify-center uppercase text-primary px-4 py-0.5 text-3xl rounded-lg hover:bg-primary-dark hover:text-white transition duration-300 ease-in-out"
    >
      {text}
    </div>
  );
};

export default Button;
