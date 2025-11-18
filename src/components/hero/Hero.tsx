import { ArrowUpLeft } from "lucide-react";
import { Button } from "../ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

import CarouselImage from "./CarouselImage";

const Hero = () => {
  return (
    <div className="bg-bg-main min-h-screen flex flex-col justify-center items-center gap-6 ">
      <h1>نكهاتنا المميزة توصل لسفرتك بكل حب</h1>
      <p>
        استمتع بأشهى الأطباق الطازجة، مُحضّرة بعناية، تجمع بين الوصفات التقليدية
        والنكهات العصرية
      </p>
      <Button
        size="lg"
        className="bg-red hover:bg-red/70 text-white cursor-pointer rounded-full px-2! py-3! flex items-center gap-2"
      >
        <ArrowUpLeft className="bg-bg-main text-red rounded-full " />
        أطلب الآن
      </Button>

      <Carousel className="w-full max-w-5xl px-5">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="">
              <CarouselImage />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default Hero;
