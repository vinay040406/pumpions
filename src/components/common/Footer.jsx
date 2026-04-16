import { FOOTER_SOCIAL_LINKS } from "@/utils/helper";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Icons from "./Icons";

const Footer = () => {
  return (
    <div
      className="bg-[url('/images/png/footer-bg-image.png')] 
                    bg-cover bg-no-repeat bg-right
                    pt-22.5 max-lg:pt-15 max-md:pt-10
                    pb-20 max-md:pb-7.5
                    w-full mx-auto px-4"
    >
      <div className="w-full flex flex-col items-center justify-center">
        {/* LOGO */}
        <div className="flex justify-center items-center">
          <Link
            href="#"
            className="relative h-20.25 w-80.5
                       max-md:h-10.5 max-md:w-48.25"
          >
            <Image
              src="/images/png/footer-logo.png"
              alt="footer text"
              fill
              className="object-contain"
            />
          </Link>
        </div>

        {/* TEXT */}
        <p
          className="max-w-106.25 max-md:max-w-62.5
                     mx-auto text-white opacity-70 uppercase 
                     text-center text-xs leading-202 
                     max-md:text-[8px] mt-4"
        >
          Suspendisse vestibulum a tellus sit amet mattis
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex gap-3 max-md:gap-2 items-center pt-6">
          {FOOTER_SOCIAL_LINKS.map((obj, i) => (
            <Link
              key={i}
              href={`https:/www.${obj.slice(0, -1)}.com`}
              target="_blank"
              className="hover:-translate-y-1 duration-300 ease-linear"
            >
              <Icons
                icon={obj}
                pathClass="fill-white"
                className={"h-4 w-4 sm:w-8.75 sm:h-8.75"}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
