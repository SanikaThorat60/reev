import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";

// Images
import img1 from "/season1.jpg";
import img2 from "/season 2.jpg";
import img3 from "/season3.png";
import img4 from "/Picture11.jpg";

export default function MultiCarousel() {
  const slides = [
    { img: img1, text: "Car 1" },
    { img: img2, text: "Car 2" },
    { img: img3, text: "Car 3" },
    { img: img4, text: "Car 4" },
  ];

  return (
    <div className="carousel-container">
      <Swiper
        slidesPerView={3}
        spaceBetween={20}
        loop={true}
        autoplay={{ delay: 2000 }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        style={{ padding: "20px 0" }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <img
              src={slide.img}
              alt={slide.text}
              className="slide-img"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
