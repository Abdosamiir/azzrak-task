type CategoryCardProps = {
  src: string;
  className?: string;
};
const CategoryCard = ({ src, className }: CategoryCardProps) => {
  return (
    <div
      className={`group w-46 h-55 rounded-t-full hover:bg-green transition-colors duration-300 delay-100 flex flex-col gap-2 items-center justify-center bg-bg-main ${className}`}
    >
      <img
        src={src}
        alt="photo"
        className="group-hover:-rotate-20 transition-transform duration-300 delay-100"
      />
      <p
        className={`text-xl text-card-title group-hover:text-white transition-colors duration-300 delay-100`}
      >
        فطائر
      </p>
      <p
        className={`text-lg text-card-title group-hover:text-white transition-colors duration-300 delay-100`}
      >
        23 وجبة متاحة
      </p>
    </div>
  );
};

export default CategoryCard;
