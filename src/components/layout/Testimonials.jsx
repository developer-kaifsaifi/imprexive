
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

// Keep your existing testimonials array and gradient unchanged.

export default function Testimonials() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-20 lg:px-14">
      <div className="mx-auto w-full max-w-[1440px]">

        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="font-manrope text-3xl font-extrabold tracking-tight text-[#17151D] sm:text-4xl lg:text-5xl">
            What Our{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: gradient }}
            >
              Clients Say
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl font-dm text-sm leading-6 text-gray-600 sm:text-base">
            Hear from leadership teams at global enterprises who have
            scaled their business engagement with us.
          </p>
        </div>

        {/* Slider */}
        <div className="relative mx-auto w-full max-w-[1100px]">

          <div
            className="h-[520px] overflow-hidden rounded-2xl text-center text-white shadow-sm sm:h-[440px] lg:h-[400px]"
            style={{ background: gradient }}
          >
            <Swiper
              modules={[Autoplay]}
              onSwiper={setSwiperInstance}
              onSlideChange={(swiper) =>
                setActiveIndex(swiper.realIndex)
              }
              slidesPerView={1}
              loop={true}
              speed={650}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              className="h-full w-full"
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.id} className="h-full">
                  <div className="flex h-full w-full flex-col items-center overflow-y-auto overscroll-contain px-8 py-10 sm:px-14 sm:py-10 lg:px-20">

                    {/* Feedback */}
                    <div className="mx-auto w-full max-w-[900px] space-y-4 break-words font-dm text-sm leading-6 text-white/95 sm:space-y-5 sm:text-base sm:leading-7">
                      {item.feedback.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Author */}
                    <div className="mt-6 flex w-full shrink-0 flex-col items-center pb-2">
                      <h3 className="font-manrope text-base font-bold sm:text-lg">
                        {item.name}
                      </h3>

                      <p className="mt-1 max-w-[500px] break-words px-2 font-dm text-xs font-medium leading-5 text-white/85 sm:text-sm">
                        {item.company}
                      </p>
                    </div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Previous */}
          <button
            type="button"
            onClick={() => swiperInstance?.slidePrev()}
            aria-label="Previous testimonial"
            className="absolute left-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-md backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#7334E4] sm:-left-5 sm:h-11 sm:w-11"
          >
            <ChevronLeft size={21} />
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={() => swiperInstance?.slideNext()}
            aria-label="Next testimonial"
            className="absolute right-1 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-md backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:text-[#7334E4] sm:-right-5 sm:h-11 sm:w-11"
          >
            <ChevronRight size={21} />
          </button>

        </div>

        {/* Pagination */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => swiperInstance?.slideToLoop(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 shadow-sm"
                  : "w-2.5 bg-gray-300 hover:bg-gray-400"
              }`}
              style={
                activeIndex === index
                  ? { background: gradient }
                  : undefined
              }
            />
          ))}
        </div>

      </div>
    </section>
  );
}
