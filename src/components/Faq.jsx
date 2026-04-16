"use client";

import React, { useState } from "react";
import Icons from "./common/Icons";

const PumpionsFaq = () => {
  const [open, setOpen] = useState(null);

  const FaqHandler = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <div
      id="faq"
      className="max-w-83.75 sm:max-w-133.75 md:max-w-183.75 mx-auto px-4 sm:px-0
                 flex flex-col justify-center items-center 
                 lg:min-h-200
                 mt-16 md:mt-35.25
                 pb-12.5 lg:pb-40
                 overflow-hidden "
    >
      <h2 className="text-lg sm:text-2xl lg:text-custom-3xl text-white leading-202 uppercase text-center pb-4 md:pb-10">
        Faq
      </h2>

      <div className="w-full flex flex-col gap-3 sm:gap-4 md:gap-6 items-center">
        {[1, 2, 3, 4, 5].map((_, index) => (
          <div key={index} className="flex flex-col w-full">
            {/* QUESTION */}
            <div
              onClick={() => FaqHandler(index)}
              className="flex w-full items-center justify-between cursor-pointer
                         px-3 sm:px-6 md:px-10 py-1 md:py-4
                         min-h-8 sm:min-h-12 md:min-h-20
                         bg-[url('/images/png/faq-bg-image.png')]
                         bg-contain md:bg-fill bg-center bg-no-repeat
                         mb-1"
            >
              <h4 className="text-black text-[8px] sm:text-xs text-center sm:text-left md:text-base uppercase">
                Aliquam eget libero vitae velit?
              </h4>

              <span
                className={`w-4 h-4 sm:w-6 sm:h-6 md:w-10 md:h-10
                            rounded-full flex items-center justify-center shrink-0
                            bg-linear-to-b hover:-translate-y-1 from-linear-orange to-gradient-orange
                            duration-500 ease-linear ${
                              open === index ? "rotate-180" : "rotate-0"
                            }`}
              >
                {open === index ? (
                  <span className="w-2 h-0.5 sm:w-3 sm:h-0.5 md:w-5 md:h-1 bg-white rounded"></span>
                ) : (
                  <Icons
                    icon={"plus"}
                    className="h-2 w-2 sm:h-3 sm:w-3 md:h-5 md:w-5"
                  />
                )}
              </span>
            </div>

            {/* ANSWER */}
            <div
              className={`duration-300 ease-linear overflow-hidden
                          text-center lg:text-left
                          px-1 w-full mr-auto ${
                            open === index
                              ? "max-h-24 sm:max-h-28 md:max-h-37.5"
                              : "max-h-0"
                          }`}
            >
              <p className="text-[8px] sm:text-xs lg:text-sm text-white leading-relaxed uppercase">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem
                ullam perspiciatis porro culpa sapiente.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PumpionsFaq;
