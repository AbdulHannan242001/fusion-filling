"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";


const Slider = () => {
  const swiperRef = useRef(null);

  const handleNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  const handlePrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleMouseEnter = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.autoplay.start();
    }
  };

  const testimonials = [
    {
      name: "Fatima S.",
      description:
        "I’m honestly so happy I discovered Fusion Fillings. The Steamy Dumplings taste like something made at home, with love and care. You can tell it’s not some commercial kitchen — the flavors are fresh, the fillings are generous, and everything is so cleanly packed. It feels like I’m getting a warm hug with every bite. I’ve already recommended it to my whole family!",
      rating: 5,
    },
    {
      name: "Ayesha K.",
      description:
        "Fusion Fillings’ Tandoori Dumplings are my absolute favorite! The mild spices and juicy filling make every bite a desi delight, perfect for satisfying my cravings. This home-based kitchen in Pakistan puts so much heart into their food, and the packaging is always spot-on. I’m hooked and have been telling all my friends to try them!",
      rating: 5,
    },
    {
      name: "Zain M.",
      description:
        "The Peri Peri Fried Dumplings from Fusion Fillings are next-level! That tangy, spicy kick with a crispy outside is pure perfection. You can feel the love from this Pakistani home kitchen in every bite, and the chutney they include is amazing. I order these weekly now and can’t stop raving about them to everyone!",
      rating: 5,
    },
    {
      name: "Sana R.",
      description:
        "I’m obsessed with Fusion Fillings’ Cheesy Dumplings! The melted cheese inside is so creamy and comforting, like a warm hug in food form. This home-based gem in Pakistan nails it with fresh ingredients and thoughtful packaging. My family loves them, and we’re already planning our next order!",
      rating: 5,
    },
  ];

  return (
    <main className="max-w-[calc(100%-10px)] md:max-w-[calc(100%-30px)] mx-auto">
      <section className="flex flex-col justify-center">
        <div className="relative w-full">
            <button
              onClick={handlePrev}
              className="absolute left-0 top-[50%] z-10 -translate-y-1/2 cursor-pointer"
            >
              <MdNavigateBefore size={24} className="text-primary" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-0 top-[50%] z-10 -translate-y-1/2 cursor-pointer"
            >
              <MdNavigateNext size={24} className="text-primary" />
            </button>
          <div onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
            <Swiper
              modules={[Autoplay]}
              spaceBetween={0}
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                640: {
                  slidesPerView: 1,
                },
                1024: {
                  slidesPerView: 1,
                },
                1200: {
                  slidesPerView: 1,
                },
                1300: {
                  slidesPerView: 1,
                },
              }}
              loop={true}
              autoplay={{
                delay: 5000,
              }}
              ref={swiperRef}
            >
              {testimonials.length > 0 &&
                testimonials.map((data, index) => (
                  <SwiperSlide key={index}>
                    <div className="w-full h-fit py-[30px] md:py-[60px] flex flex-col max-w-3xl mx-auto gap-[20px] justify-center items-center cursor-grab">
                      <p className="text-xl md:text-3xl font-bold">{data.name}</p>
                      <p className="text-xs md:text-base text-center leading-relaxed">
                        {data.description}
                      </p>
                    </div>
                  </SwiperSlide>
                ))}
            </Swiper>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Slider;
