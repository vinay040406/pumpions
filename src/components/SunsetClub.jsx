"use client";
import Image from "next/image";
import Heading from "./common/Heading";
import Title from "./common/Title";
import { SUNSET_CLUB_DATA } from "@/utils/helper";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SunsetClub = () => {
  return (
    <div
      className="mx-auto max-w-360 w-full flex flex-col 
                    gap-30 max-lg:gap-20 max-md:gap-10
                    mt-25 max-md:mt-15
                    text-center text-white px-4"
    >
      {/* HEADING */}
      <div className="w-full flex flex-col gap-5">
        <Title
          title={"Community + Funding + Sunset"}
          className={"text-base md:text-xl"}
        />
        <Heading
          heading={"SUNSET CLUB MEMBERSHIP PERKS"}
          className={"text-2xl lg:text-4xl"}
        />
      </div>

      {/* CONTENT */}
      <div className="w-full flex items-center gap-8 max-lg:flex-col max-lg:gap-10">
        {/* LEFT IMAGE */}
        <div className="min-h-45.75 sm:min-h-111.5 relative h-full lg:max-w-223 w-full max-lg:max-w-150">
          <Image
            src={"/images/webp/sunset-club.webp"}
            fill
            alt="sunset-club"
            className="object-contain"
          />
        </div>

        {/* DESKTOP GRID */}
        <div className="grid grid-cols-2 gap-2.5 lg:gap-2 max-lg:max-w-141.75 max-w-92.5 w-full max-sm:hidden">
          {SUNSET_CLUB_DATA.map((item, index) => (
            <div
              key={index}
              className="bg-cover bg-center
                         py-7 lg:py-6 px-6 max-md:px-9 max-md:py-4 
                         relative overflow-hidden 
                         text-black hover:text-white lg:max-h-50 h-76.75
                         duration-300 ease-in lg:min-w-45.25 w-full min-w-69.5
                         bg-[url('/images/webp/sunset-club-cards-bg-image.webp')] 
                         hover:bg-[url('/images/png/sunset-club-card-hover.png')]"
            >
              <div className="flex flex-col items-center w-full mx-auto text-center">
                <div className="lg:h-12 h-22.5 w-18.5 lg:w-12 relative">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <span className="lg:text-xs text-base uppercase mt-4">
                  {item.title}
                </span>

                <p className="uppercase text-[10px] lg:text-[6.53px] opacity-70 leading-205 mt-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ MOBILE SWIPER */}
        <Swiper
          spaceBetween={25}
          autoplay
          loop
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            350: {
              slidesPerView: 1.2,
            },
            430: {
              slidesPerView: 1.5,
            },
          }}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          className="sm:hidden! w-full max-w-112.5 pb-10!  pl-4! min-h-86.75"
        >
          {SUNSET_CLUB_DATA.map((item, index) => (
            <SwiperSlide key={index}>
              <div
                className="bg-contain bg-center bg-no-repeat
                           py-6 px-6
                           relative overflow-hidden 
                           text-black hover:text-white min-h-76.75
                           duration-300 ease-in min-w-69.5 sm:min-w-[320px]
                           bg-[url('/images/webp/sunset-club-cards-bg-image.webp')] 
                           hover:bg-[url('/images/webp/sunset-club-card-hover.png')]"
              >
                <div className="flex flex-col items-center w-full mx-auto text-center">
                  <div className="h-16 w-16 relative">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <span className="text-base uppercase mt-4">{item.title}</span>

                  <p className="uppercase text-[10px] opacity-70 mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SunsetClub;
