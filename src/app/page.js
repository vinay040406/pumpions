"use client";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import MeetPumpions from "@/components/MeetPumpions";
import OgPumpions from "@/components/OgPumpions";
import PumpMap from "@/components/PumpMap";
import Sunset from "@/components/Sunset";
import SunsetClub from "@/components/SunsetClub";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="flex flex-col h-full w-full bg-primary text-white overflow-hidden">
      <Hero />
      <MeetPumpions />
      <Sunset />
      <SunsetClub />
      <PumpMap />
      <OgPumpions />
      <Faq />
      <button
        onClick={scrollTop}
        className={`fixed bottom-6 right-6 z-99
            bg-orange text-white 
            w-12 h-12 rounded-full 
            flex items-center justify-center 
            shadow-lg transition-all duration-300
            hover:scale-110 cursor-pointer
            text-xl font-bold
            ${show ? "opacity-100" : "opacity-0 pointer-events-none"}
          `}
      >
        ↑
      </button>
    </div>
  );
};

export default Page;
