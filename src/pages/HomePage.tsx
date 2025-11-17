import CategoryCard from "@/components/cards/CategoryCard";
import CarouselImage from "@/components/hero/CarouselImage";

const HomePage = () => {
  return (
    <>
      <CategoryCard bgColor="bg-bg-main" textColor="text-card-title" />
      <CategoryCard bgColor="bg-green" textColor="text-white" />
      <CarouselImage />
    </>
  );
};

export default HomePage;
