import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

export default function SectionCards() {
  const products = [
    { id: 1, name: "هدفون انکر SoundCore R50i NC", oldPrice: "1,400,000", newPrice: "251,000", img: "./air1.webp" },
    { id: 2, name: "اسپیکر بلوتوثی قابل حمل انکر مدل Glow", oldPrice: "1,200,000", newPrice: "950,000", img: "./speake1.webp" },
    { id: 3, name: "هدفون بلوتوثی اپل مدل AirPods Pro 2nd New Generation 2023", oldPrice: "2,500,000", newPrice: "1,800,000", img: "./air2.webp" },
    { id: 4, name: "اسپیکر هارمن کاردن مدل Aura Studio 4", oldPrice: "3,000,000", newPrice: "2,200,000", img: "./speake2.webp" },
    { id: 5, name: "هدفون بلوتوثی اپل مدل AirPods 4 نسخه نویز کنسلینگ", oldPrice: "2,200,000", newPrice: "1,600,000", img: "./phone.webp" },
    { id: 6, name: "هدفون بلوتوثی اپل مدل AirPods 4 نسخه نویز کنسلینگ", oldPrice: "2,000,000", newPrice: "1,400,000", img: "./air4.webp" },
  ];

  return (
    <section className="mt-15 w-full px-4 py-6">
      <Swiper
        modules={[Navigation, Autoplay]}
        slidesPerView={1}
        spaceBetween={20}
        navigation
        loop
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="flex justify-center"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="flex justify-center">
            <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center w-72 md:w-80 h-[300px]">
              <img
                src={product.img}
                alt={product.name}
                className="w-[80px] h-48 object-cover rounded-md mb-4"
              />
              <h4 className="text-lg font-bold mb-2 text-center">{product.name}</h4>
              <div className="flex items-center gap-2 mt-auto">
                <span className="line-through text-gray-400">{product.oldPrice} تومان</span>
                <span className="text-red-600 font-bold">{product.newPrice} تومان</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
  