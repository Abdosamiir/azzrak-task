import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react";
const FoodCard = ({ src }: { src: string }) => {
  return (
    <div className="group relative mb-40 w-[calc(50%-10px)] md:w-auto ">
      <div className="relative flex flex-col justify-center items-center bg-bg-main group-hover:bg-green transition-colors duration-300 delay-100 w-full md:w-60 h-60 rounded-[10%_10%_10%_10%/50%_50%_50%_50%] overflow-hidden">
        <div className="bg-red p-2 rounded-r-lg text-white absolute top-4 left-1 ">
          خصم 20%
        </div>
        <img
          src={src}
          alt="Delicious Cubano Sandwich"
          className="w-45 group-hover:-rotate-20 transition-transform duration-600 delay-100"
        />
      </div>
      <div className="absolute top-full left-1/2 -translate-x-1/2 flex flex-col justify-center items-center gap-2 pt-4 z-20">
        <Button className="cursor-pointer bg-orange group-hover:bg-red group-hover:text-white transition-colors duration-300 delay-100 rounded-full text-black hover:bg-red hover:text-white -mt-8 shadow-lg">
          أضف الي السلة <ShoppingCart className="" />
        </Button>
        <h3 className="text-lg text-center w-80 font-bold">
          ساندوتش تركي مدخن
        </h3>
        <p className="text-card-title w-30 md:w-60 text-sm text-center">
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
