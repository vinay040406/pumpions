"use client";
import { NAV_LINKS, NAV_SOCIAL_LINKS } from "@/utils/helper";
import Image from "next/image";
import Link from "next/link";
import Icons from "./Icons";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const Navbar = () => {
  const params = usePathname();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    document.body.style.overflowY = open ? "hidden" : "auto";
  }, [open]);

  const handleOpenClick = () => {
    setOpen(false);
  };
  return (
    <div
      className={`flex w-full md:pt-7 py-5 fixed top-0 z-20 transition-all duration-300 px-4 xl:px-0 backdrop-blur-lg bg-transparent`}
    >
      <div className="max-w-285 mx-auto w-full px-8 max-[381]:px-4 sm:px-10 lg:px-15 relative flex justify-between items-center h-11.75 sm:h-19.25 overflow-x-hidden ">
        <Image
          src="/images/webp/navbar-bg-image.webp"
          alt="navbar bg"
          width={2000}
          height={77}
          className="absolute w-full h-full object-center left-0 top-0"
        />

        {/* CONTENT */}
        <div className="flex w-full items-center justify-between relative z-10">
          {/* LEFT */}
          <div className="flex gap-4 items-center">
            <Image
              onClick={handleOpenClick}
              src={"/images/webp/logo.webp"}
              height={47}
              width={41}
              alt="logo"
              className="object-contain sm:h-11.75 w-auto z-10"
            />
            <ul
              onTransitionEnd={() => {
                if (closing) {
                  setOpen(false);
                  setClosing(false);
                }
              }}
              className={`menu
              ${open && !closing ? "show" : ""}
            `}
            >
              {NAV_LINKS.map((link, index) => (
                <li
                  key={index}
                  className="leading-130 uppercase flex flex-col gap-1 li text-black"
                >
                  <Link onClick={() => setOpen(false)} href={link.href}>
                    {link.title}
                  </Link>

                  {params === link.href && (
                    <span className="h-1 bg-yellow w-full"></span>
                  )}
                </li>
              ))}

              {/* MOBILE SOCIAL */}
              <div className="flex gap-3 md:hidden">
                {NAV_SOCIAL_LINKS.map((item, index) => (
                  <Link
                    key={index}
                    href={`https:/www.${item}.com`}
                    target="_blank"
                  >
                    <Icons icon={item} />
                  </Link>
                ))}
              </div>
            </ul>
          </div>

          {/* RIGHT */}
          <div className="hidden md:flex gap-3 absolute right-20">
            {NAV_SOCIAL_LINKS.map((item, index) => (
              <Link key={index} href={`https:/www.${item}.com`} target="_blank">
                <Icons
                  icon={item}
                  className="duration-300 ease-linear hover:-translate-y-1"
                />
              </Link>
            ))}
          </div>

          {/* HAMBURGER */}
          <div
            onClick={() => setOpen(!open)}
            className="flex flex-col gap-0.5 sm:gap-1.5 cursor-pointer lg:hidden z-30 overflow-hidden"
          >
            <span
              className={`w-7 sm:w-8 h-1 bg-black duration-300 ${
                open ? "rotate-45 translate-y-2" : ""
              }`}
            ></span>
            <span
              className={`w-7 sm:w-8 h-1 bg-black duration-300 ${
                open ? "opacity-0" : ""
              }`}
            ></span>
            <span
              className={`w-5 sm:w-6  h-1 bg-black duration-300 ${
                open ? "-rotate-45 -translate-y-2 w-8 sm:w-9 " : ""
              }`}
            ></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
