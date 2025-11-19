import photo from "@/assets/images/delicious-cubano-sandwich-isolated-transparent-background 1.png";
import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react";
const FoodCard = () => {
  return (
    <div className="relative mb-60 flex flex-col justify-center items-center bg-bg-main w-60 h-60 rounded-[10%_10%_10%_10%/50%_50%_50%_50%]">
      <div className="bg-red p-2 rounded-lg text-white absolute top-5 left-1">
        خصم 20%
      </div>
      <img src={photo} alt="Delicious Cubano Sandwich" className="w-45" />
      <div className="absolute -bottom-32  flex flex-col items-center gap-2">
        <Button className="cursor-pointer bg-orange rounded-full text-black hover:bg-orange/80 ">
          أضف الي السلة <ShoppingCart className="" />
        </Button>
        <h3 className="text-lg font-bold">ساندوتش تركي مدخن</h3>
        <p className="text-card-title text-sm text-center">
          شرائح تركي مدخن مع مخلل وصوص خاص داخل خبز تست محمص شهي
        </p>
        <div className="inline-flex gap-2">
          <p className="text-card-title line-through "> 24 رس</p>
          <p className="font-normal text-red text-lg">16 رس</p>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
