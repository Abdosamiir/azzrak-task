const CarouselImage = ({ src }: { src: string }) => {
  return (
    <div>
      <img
        src={src}
        alt=""
        className=" rounded-full border-4 border-black outline-2 outline-orange  "
      />
    </div>
  );
};

export default CarouselImage;
