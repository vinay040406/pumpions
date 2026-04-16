import Image from "next/image";
import Heading from "./common/Heading";

const PumpMap = () => {
  return (
    <div className="max-w-285.75 w-full mx-auto flex lg:flex-row flex-col-reverse text-center px-4 xl:px-0 gap-14.25 items-center mt-20 md:mt-25.5">
      <div className="flex md:h-93.5 md:w-101.75 justify-center items-center">
        <Image
          src={"/images/webp/pumpmap.webp"}
          height={374}
          width={407}
          alt="pumpmap"
          className="object-cover object-center"
        />
      </div>
      <div className="flex flex-col gap-4 max-w-174.5 w-full md:text-left text-center ">
        <Heading
          heading={"PUMPMAP"}
          className={"text-2xl lg:text-4xl"}
        />
        <p className="text-sm leading-230 uppercase">
          We want to avoid overpromising from the get go. For that, we are
          approaching roadmaps slightly differently. Pumpions will continue to
          evolve overtime as a brand and move closer to its biggest goal. To
          empower individuals with art.
        </p>
        <p className="text-sm leading-230 uppercase">
          By owning a Pumpion you will have access to a vibrant, positive, and
          rewarding community, meet like-minded and kind human beings, and most
          importantly, you will be supporting and celebrating the next
          generation of artists and animations studios.
        </p>
      </div>
    </div>
  );
};

export default PumpMap;
