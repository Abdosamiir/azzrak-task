import CategorySection from "@/components/category/CategorySection";
import FeedBack from "@/components/feedback/FeedBack";
import CategoryFoodSection from "@/components/food/CategoryFoodSection";
import Header from "@/components/header/Header";
import TopHeader from "@/components/header/TopHeader";
import Hero from "@/components/hero/Hero";

const HomePage = () => {
  return (
    <>
      <TopHeader />
      <Header />
      <Hero />
      <CategorySection />
      <CategoryFoodSection />
      <FeedBack />
    </>
  );
};

export default HomePage;
