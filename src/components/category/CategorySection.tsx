import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import CategoryCard from "./CategoryCard";
import groupTitle from "@/assets/images/Group-title.png";

const CategorySection = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center mt-20">
      <h1 className="text-3xl font-bold">
        استكشف أقسام <span className="text-red">قائمتنا</span>
      </h1>
      <p className="text-card-title text-lg">
        من المذاق الشرقي الأصيل إلى النكهات العالمية… في سفرة، كل طبق هو حكاية
      </p>
      <img src={groupTitle} alt="" />

      <Carousel className="w-full max-w-5xl px-5">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="">
              <CategoryCard bgColor="bg-bg-main" textColor="text-card-title" />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="bg-red text-white cursor-pointer" />
        <CarouselNext className="bg-red text-white cursor-pointer" />
      </Carousel>
    </div>
  );
};

export default CategorySection;
