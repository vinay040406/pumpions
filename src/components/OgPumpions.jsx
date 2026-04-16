"use client";
import Image from "next/image";
import Heading from "./common/Heading";
import Icons from "./common/Icons";
import { OG_PUMPIONS_DATA } from "@/utils/helper";
import Button from "./common/Button";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const OgPumpions = () => {
  return (
    <div className="max-w-285.75 w-full mx-auto flex flex-col mt-20 lg:mt-45.75 gap-0 sm:gap-10  xl:px-0 lg:gap-19.75 text-center items-center">
      <Heading
        heading={"OG PUMPIONS"}
        className={"text-2xl lg:text-custom-3xl"}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-20 gap-y-5 lg:gap-16 max-md:hidden">
        {OG_PUMPIONS_DATA.map((i, index) => (
          <div key={index} className="flex flex-col gap-7.75 items-center">
            <Image src={i.image} height={208} width={226} alt={i.name} />

            <div className="flex flex-col items-center">
              <h4 className="text-2xl leading-202 uppercase">{i.name}</h4>
              <span className="leading-202 opacity-70 uppercase">
                {i.profession}
              </span>

              <div className="flex gap-2.75 mt-4">
                {["discord", "twitter"].map((item, idx) => (
                  <Link href={"/"} key={idx}>
                    <Icons
                      icon={item}
                      pathClass={"fill-orange"}
                      className="duration-300 ease-linear hover:-translate-y-1"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Swiper
        spaceBetween={16}
        pagination={{ clickable: true }}
        modules={[Pagination]}
        breakpoints={{
          0: {
            slidesPerView: 1.2,
          },
          350: {
            slidesPerView: 1.6,
          },
        }}
        className="md:hidden! w-full min-w-75 pb-10! overflow-hidden "
      >
        {OG_PUMPIONS_DATA.map((i, index) => (
          <SwiperSlide key={index} className="mr-0! w-fit!">
            <div className="flex flex-col gap-6 items-center w-62.5">
              <Image src={i.image} height={180} width={200} alt={i.name} />

              <div className="flex flex-col items-center">
                <h4 className="text-lg uppercase">{i.name}</h4>
                <span className="opacity-70 text-sm uppercase">
                  {i.profession}
                </span>

                <div className="flex gap-3 mt-3">
                  {["discord", "twitter"].map((item, idx) => (
                    <Link href={"/"} key={idx}>
                      <Icons
                        icon={item}
                        pathClass={"fill-orange"}
                        className="hover:-translate-y-1 duration-300"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Button
        text={"WE ARE HIRING"}
        className={"w-fit text-black px-6 py-4 mt-2.5 lg:mt-0 "}
      />
    </div>
  );
};

export default OgPumpions;
