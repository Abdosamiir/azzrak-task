import groupTitle from "@/assets/images/Group-title.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import CarouselFeedback from "./CarouselFeedback";
import Autoplay from "embla-carousel-autoplay";

const FeedBack = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-5 px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-center">
        قالوا عن سفرة
      </h1>
      <p className="text-card-title text-base md:text-lg text-center px-4">
        آراء عملائنا تثبت تميزنا، وكل تجربة معهم تزيدنا فخر
      </p>
      <img src={groupTitle} alt="" className="" />

      <Carousel
        className="w-full max-w-5xl  md:px-12 lg:px-5"
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        <CarouselContent>
          {Array.from({ length: 3 }).map((_, index) => (
            <CarouselItem key={index} className="">
              <CarouselFeedback />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 bg-green text-white cursor-pointer" />
        <CarouselNext className="hidden md:flex -right-12 bg-green text-white cursor-pointer" />
      </Carousel>
    </div>
  );
};

export default FeedBack;
