import Heading from "./common/Heading";
import Image from "next/image";

const MeetPumpions = () => {
  return (
    <div className="pt-15 md:pt-25 lg:pt-37.5 md:pb-10 px-4 mx-auto flex justify-center">
      <div
        className="relative w-full max-w-85.5 sm:max-w-192.5 xl:max-w-272.5
                   flex flex-col
                   py-8 sm:py-10 lg:py-14
                   px-4 sm:px-6 lg:px-8
                   justify-center items-center
                   text-white
                   gap-3 text-center
                   min-h-132.5  sm:min-h-83.25"
      >
        {/* Mobile bg */}
        <Image
          src="/images/png/meet-pumpions-bg-sm.png"
          alt="background"
          fill
          className="object-fill sm:hidden rounded-xl"
        />
        {/* Desktop bg */}
        <Image
          src="/images/webp/meet-pumpions-bg-image.webp"
          alt="background"
          fill
          className="object-fill hidden sm:block rounded-xl"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center  gap-3 sm:gap-4 text-center ">
          <Heading
            heading={"MEET THE PUMPIONS"}
            className="text-xl md:text-2xl lg:text-4xl"
          />
          <p className="text-sm  md:text-sm leading-230 uppercase max-w-70 sm:max-w-150 lg:max-w-225">
            They're an exclusive collection of 1,000 utility-enabled (& weirdly
            familiar) PFPs. Each Pumpion unlocks a sunset club membership,
            exclusive merch, allowlists, giveaways, raffles and contributes to
            supporting artists & animations studios all over the world.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MeetPumpions;
