import photo from "@/assets/images/fresh-crostata-isolated-transparent-background 1.png";

type CategoryCardProps = {
  bgColor: string;
  textColor?: string;
};
const CategoryCard = ({ bgColor, textColor }: CategoryCardProps) => {
  return (
    <div
      className={` w-46 h-55 rounded-t-full  flex flex-col gap-2 items-center justify-center ${bgColor}`}
    >
      <img src={photo} alt="" />
      <p className={`text-xl ${textColor}`}>فطائر</p>
      <p className={`text-lg ${textColor}`}>23 وجبة متاحة</p>
    </div>
  );
};

export default CategoryCard;
