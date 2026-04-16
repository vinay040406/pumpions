"use client";
import { MARQUE1_DATA, MARQUE2_DATA } from "@/utils/helper";
import Heading from "./common/Heading";
import Title from "./common/Title";

import Marquee from "react-fast-marquee";
import Image from "next/image";

const Sunset = () => {
  return (
    <div
      style={{ backgroundImage: `url('/images/png/familiar-bg-image.png')` }}
      className="w-screen relative bg-cover md:bg-contain bg-center bg-no-repeat flex-col text-white
      items-end justify-center min-h-200 lg:h-312 mt-4 flex"
    >
      <div className="overflow-hidden w-full flex flex-col gap-3 md:gap-7.5 h-3/4 justify-end md:pb-25">
        <div className="flex flex-col gap-5 text-center mb-12.5 md:mb-17.5 px-4 lg:px-0">
          <Title
            title={"PEAK AT THE SUNSET"}
            className={"text-base md:text-xl"}
          />
          <Heading
            heading={"THEY SURE LOOK FAMILIAR "}
            className={"text-2xl lg:text-4xl"}
          />
        </div>
        <Marquee speed={40} pauseOnHover className="max-w-420 mx-auto">
          {MARQUE1_DATA.map((item, index) => (
            <div
              key={index}
              className="mx-6 flex items-center justify-center w-26.75 sm:w-43.75 h-29.5 md:h-48.25 rounded-lg relative "
            >
              <Image src={item} fill alt="logo" className="object-contain" />
            </div>
          ))}
        </Marquee>

        <Marquee
          speed={40}
          pauseOnHover
          direction="right"
          className="max-w-420 mx-auto"
        >
          {MARQUE2_DATA.map((item, index) => (
            <div
              key={index}
              className="mx-6 flex items-center justify-center w-26.75 sm:w-43.75 h-29.5 md:h-48.25 relative rounded-lg"
            >
              <Image src={item} fill alt="logo" className="object-contain" />
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default Sunset;
