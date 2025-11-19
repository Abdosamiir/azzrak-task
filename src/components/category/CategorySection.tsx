import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import CategoryCard from "./CategoryCard";
import groupTitle from "@/assets/images/Group-title.png";
import photo from "@/assets/images/fresh-crostata-isolated-transparent-background 1.png";
import frise from "@/assets/images/Frame 38.png";
import chicken from "@/assets/images/Frame 37.png";
import burger from "@/assets/images/Frame 35.png";
import pizza from "@/assets/images/crispy-mixed-pizza-with-olives-sausage 1.png";
import Autoplay from "embla-carousel-autoplay";

const CategorySection = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center mt-20 p-4 md:px-40">
      <h1 className="text-xl md:text-3xl font-bold">
        استكشف أقسام <span className="text-red">قائمتنا</span>
      </h1>
      <p className="text-card-title text-center text-lg">
        من المذاق الشرقي الأصيل إلى النكهات العالمية… في سفرة، كل طبق هو حكاية
      </p>
      <img src={groupTitle} alt="title" className="" />

      <Carousel
        className="w-full max-w-5xl px-5"
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="flex gap-5">
              <CategoryCard src={photo} />
              <CategoryCard src={frise} />
              <CategoryCard src={chicken} className="hidden md:flex" />
              <CategoryCard src={pizza} className="hidden md:flex" />
              <CategoryCard src={burger} className="hidden md:flex" />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-10 bg-red text-white cursor-pointer" />
        <CarouselNext className="hidden md:flex -right-10 bg-red text-white cursor-pointer" />
      </Carousel>
    </div>
  );
};

export default CategorySection;
