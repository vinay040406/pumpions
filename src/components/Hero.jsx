"use client";
import React from "react";
import Button from "./common/Button";
import Image from "next/image";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div
      style={{ backgroundImage: `url('/images/webp/hero-bg-image.webp')` }}
      className="bg-cover bg-center w-full flex flex-col justify-end md:justify-center xl:justify-end items-center 
                 pt-7.5 max-lg:pt-5 max-md:px-4 max-xl:px-8 
                 min-h-213.25 max-md:min-h-130 overflow-hidden"
    >
      <div className="flex flex-col relative w-full mt-17.5 max-lg:mt-12 max-md:mt-8">
        {/* LEFT CLOUD */}
        <motion.div
          initial={{ x: 0, y: 0 }}
          animate={{ x: [0, 60, 0], y: [-40, 0, -40] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={"/images/webp/cloud.webp"}
            height={85}
            width={166}
            alt="cloud"
            className="absolute left-5 top-[17%] 
                       max-xl:-left-20 max-xl:top-[15%] 
                       max-lg:left-[-11%] max-lg:top-[15%] 
                       max-md:-left-[30%] max-md:top-[13%]"
          />
        </motion.div>

        {/* RIGHT CLOUD */}
        <motion.div
          initial={{ x: 0, y: 0 }}
          animate={{ x: [0, -60, 0], y: [-20, 0, -20] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={"/images/webp/cloud.webp"}
            height={78}
            width={152}
            alt="cloud"
            className="absolute right-5 top-[15%] 
                       max-xl:top-[17%] max-xl:-right-5 
                       max-lg:right-0 max-lg:h-14 max-lg:w-27
                       max-md:-right-[15%]"
          />
        </motion.div>

        {/* HERO IMAGE */}
        <div
          className="max-w-224.75 w-full mx-auto flex justify-center items-center 
                        relative h-56.25 max-lg:h-45 max-md:h-30"
        >
          <Image
            src={"/images/png/hero-banner.png"}
            fill
            className="md:object-cover object-contain"
            alt="hero-banner"
          />
        </div>
      </div>

      {/* TEXT + BUTTON */}
      <div className="flex flex-col gap-10 max-lg:gap-8 max-md:gap-5 items-center text-black">
        <h3
          className="text-xl leading-230 uppercase mt-6 
                       max-md:text-sm max-md:text-center max-md:max-w-56.25"
        >
          Own, support & celebrate art.
        </h3>

        <Button
          text={"GET STARTED"}
          className="w-fit px-10 py-4 mb-50 
                     max-lg:mb-37.5 max-md:mb-20"
        />
      </div>
    </div>
  );
};

export default Hero;
