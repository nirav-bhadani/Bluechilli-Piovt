"use client";

import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const SLIDES = [
  {
    image: "/images/pivot-academy-leeds-killingbeck-2030dsc_9444-1-768x512-1.webp",
    width: 768,
    height: 512,
    quote: "\"I found the right place for me.\"",
    who: "Reggie, current learner",
  },
  {
    image: "/images/stories2.webp",
    width: 937,
    height: 625,
    quote: "\"For the first time, it feels like everything is going to be okay.\"",
    who: "Dawn, parent",
  },
  {
    image: "/images/teaching_2_hero-1-1024x480.webp",
    width: 1024,
    height: 480,
    quote: "\"It's the place that helped me believe in myself again.\"",
    who: "Millie, former learner, now studying animal care at college",
  },
];

/**
 * Quote slider. Same Swiper settings and class names as the live site, so the
 * theme stylesheet (which already includes Swiper's CSS) styles it.
 */
export function StoriesSlider() {
  return (
    <div className="home-overlay-slider-media">
      <Swiper
        className="js-overlay-slider"
        modules={[Navigation, Pagination]}
        loop
        slidesPerView={1}
        spaceBetween={16}
        speed={600}
        navigation={{ nextEl: ".overlay-slider-next", prevEl: ".overlay-slider-prev" }}
        pagination={{ el: ".overlay-slider-pagination", clickable: true }}
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.image}>
            <div className="overlay-slide">
              <img
                width={slide.width}
                height={slide.height}
                src={slide.image}
                className="overlay-slide-img"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div className="overlay-slide-caption">
                <h3 className="overlay-slide-heading">{slide.quote}</h3>
                <p className="overlay-slide-text">{slide.who}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="overlay-slider-nav-wrap">
        <div className="overlay-slider-pagination" />
        <div className="overlay-slider-controls">
          <button className="overlay-slider-prev" type="button" aria-label="Previous slide">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button className="overlay-slider-next" type="button" aria-label="Next slide">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
