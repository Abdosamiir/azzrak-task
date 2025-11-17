import heroPhoto from "@/assets/images/hero.png";

const CarouselImage = () => {
  return (
    <div>
      <img
        src={heroPhoto}
        alt=""
        className="w-1/2 rounded-full border-6 border-black outline-2 outline-orange"
      />
    </div>
  );
};

export default CarouselImage;
