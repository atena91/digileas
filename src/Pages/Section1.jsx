import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay } from "swiper/modules";

export default function Section1() {
  return (
    <section className="mt-30 w-full px-4 py-6">
      <Swiper
        modules={[Autoplay]}
        slidesPerView={1} 
        spaceBetween={16}
        loop
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        grabCursor={true}
        className="w-full"
      >
        <SwiperSlide className="w-[400px] mx-auto">
          <img src="/1.webp" className="w-full h-64 md:h-80 object-cover rounded-lg  h-auto object-cover" />
        </SwiperSlide>

        <SwiperSlide className="w-[400px] mx-auto">
          <img src="/2.webp" className="w-full h-64 md:h-80 object-cover rounded-lg  h-auto object-cover" />
        </SwiperSlide>

        <SwiperSlide className="w-[400px] mx-auto">
          <img src="/3.webp" className="w-full h-64 md:h-80 object-cover rounded-lg  h-auto object-cover" />
        </SwiperSlide>

        <SwiperSlide className="w-[400px] mx-auto">
          <img src="/4.webp" className="w-full h-64 md:h-80 object-cover rounded-lg  h-auto object-cover" />
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
