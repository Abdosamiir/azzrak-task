import { ArrowUpLeft } from "lucide-react";
import { Button } from "../ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";

import CarouselImage from "./CarouselImage";
import heroPhoto from "@/assets/images/Rectangle 6.png";
import heroPhoto2 from "@/assets/images/Rectangle 7.png";
import heroPhoto3 from "@/assets/images/Rectangle 8.png";
import werk from "@/assets/images/werk.png";
import psd from "@/assets/images/psd.png";
import pizza from "@/assets/images/Frame 24.png";
import flower from "@/assets/images/Group.png";

const CarouselImages = [heroPhoto, heroPhoto2, heroPhoto3];

const Hero = () => {
  return (
    <div className="relative bg-bg-main min-h-fit md:min-h-screen flex flex-col justify-start md:justify-center items-center gap-6 p-4 ">
      <img
        src={werk}
        alt="werk"
        className="hidden lg:block absolute top-10 right-5"
      />
      <img
        src={psd}
        alt="psdphoto"
        className="hidden lg:block absolute top-0 right-0"
      />

      <img
        src={pizza}
        alt="pizzaphoto"
        className=" hidden lg:block w-80 absolute top-0 left-0"
      />
      <h1 className="text-xl md:text-4xl text-center font-bold ">
        نكهاتنا المميزة توصل لسفرتك بكل حب
      </h1>
      <p className="text-card-title text-xl text-center font-light">
        استمتع بأشهى الأطباق الطازجة، مُحضّرة بعناية، تجمع بين الوصفات التقليدية
        والنكهات العصرية
      </p>
      <Button
        size="lg"
        className="bg-red hover:bg-red/70 text-white cursor-pointer rounded-full p-3! flex items-center gap-2"
      >
        <ArrowUpLeft className="bg-bg-main text-red rounded-full " />
        أطلب الآن
      </Button>

      <Carousel
        className="max-w-96 md:max-w-5xl px-5"
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        <CarouselContent>
          {CarouselImages.map((src, index) => (
            <CarouselItem key={index} className="">
              <CarouselImage src={src} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex bg-green text-white cursor-pointer" />
        <CarouselNext className="hidden md:flex bg-green text-white cursor-pointer" />
      </Carousel>

      <img
        src={flower}
        alt=""
        className="hidden lg:block absolute bottom-5 left-10"
      />
    </div>
  );
};

export default Hero;
