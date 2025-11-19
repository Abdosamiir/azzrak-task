import groupTitle from "@/assets/images/Group-title.png";
import FoodCard from "./FoodCard";

const CategoryFoodSection = () => {
  return (
    <div className="flex flex-col gap-5 justify-center items-center mt-20">
      <h1 className="text-3xl font-bold">تجربة فاخرة بسعر أخف</h1>
      <p className="text-card-title text-lg">
        دلّل نفسك بأشهى الأطباق المختارة مع خصومات حصرية{" "}
      </p>
      <img src={groupTitle} alt="" />

      <div>
        <FoodCard />
      </div>
    </div>
  );
};

export default CategoryFoodSection;
