import groupTitle from "@/assets/images/Group-title.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import CarouselFeedback from "./CarouselFeedback";

const FeedBack = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-5">
      <h1 className="text-3xl font-bold">قالوا عن سفرة</h1>
      <p className="text-card-title text-lg">
        آراء عملائنا تثبت تميزنا، وكل تجربة معهم تزيدنا فخر
      </p>
      <img src={groupTitle} alt="" />

      <Carousel className="w-full max-w-5xl px-5">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="">
              <CarouselFeedback />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="bg-green text-white cursor-pointer" />
        <CarouselNext className="bg-green text-white cursor-pointer" />
      </Carousel>
    </div>
  );
};

export default FeedBack;
