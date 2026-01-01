import React from "react";

export default function HoverImages() {
  return (
    <div className="  flex flex-col md:flex-row gap-4 mt-20">
      <div className="w-full md:w-1/3 h-48 overflow-hidden rounded-lg">
        <img
          src="./12.webp"
          alt=""
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </div>

      <div className="w-full md:w-1/3 h-48 overflow-hidden rounded-lg">
        <img
          src="./13.webp"
          alt=""
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out hover:scale-110"
        />
      </div>

      <div className="w-full md:w-1/3 h-48 overflow-hidden rounded-lg">
        <img
          src="./14.webp"
          alt=""
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </div>
    </div>
  );
}
