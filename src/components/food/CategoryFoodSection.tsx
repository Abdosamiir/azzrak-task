import groupTitle from "@/assets/images/Group-title.png";
import FoodCard from "./FoodCard";
import photo from "@/assets/images/delicious-cubano-sandwich-isolated-transparent-background 1.png";
import photo2 from "@/assets/images/delicious-spicy.png";
import photo3 from "@/assets/images/burger-png.png";
import photo4 from "@/assets/images/yummy-delicious.png";

const CategoryFoodSection = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center mt-20 px-6 md:px-40">
      <h1 className="text-xl text-center md:text-3xl font-bold">
        تجربة فاخرة بسعر أخف
      </h1>
      <p className="text-card-title text-center text-lg">
        دلّل نفسك بأشهى الأطباق المختارة مع خصومات حصرية{" "}
      </p>
      <img src={groupTitle} alt="title" />

      <div className="flex flex-wrap gap-5 mb-20 justify-center">
        <FoodCard src={photo} />
        <FoodCard src={photo2} />
        <FoodCard src={photo3} />
        <FoodCard src={photo4} />
      </div>
    </div>
  );
};

export default CategoryFoodSection;
