import layer from "@/assets/images/Layer_1.png";
import fries from "@/assets/images/fries.png";
import person from "@/assets/images/5.png";
import man from "@/assets/images/person-2.png";

const CarouselFeedback = () => {
  return (
    <div className="bg-orange flex justify-between items-center p-6 rounded-[7rem] ">
      <div className="bg-white relative flex flex-col gap-2 justify-center items-end w-1/2 py-10 px-10 rounded-[7rem]  ">
        <div className="w-full flex justify-between items-center">
          <img src={layer} alt="" />
          <span className="w-20 h-full px-2 bg-orange rounded-full text-white text-2xl text-center">
            *****
          </span>
        </div>
        <p className="text-end text-[#323232] leading-6">
          طلبت أونلاين من سفرة، وتوقعت يتأخر أو يوصل بارد… بالعكس، وصل بدري وحار
          كأني آكل داخل المطعم. البرجر خطير، اللحم عصاري والجبنة سايحة، والبطاطس
          مقرمشة مثل ما أحب. من جد يهتمّون بأدق التفاصيل
        </p>
        <p className="font-bold text-lg">فهد سالم</p>
        <p className="text-card-title">مدير فني</p>
        <img src={fries} alt="" className="w-30 absolute -bottom-10 -left-3" />
      </div>
      <div className="w-1/2 relative flex flex-wrap gap-6 items-start justify-center">
        <img src={man} alt="" className="w-20 h-20 rounded-full" />
        <img src={man} alt="" className="w-24 h-24 rounded-full mt-8" />
        <img src={man} alt="" className="w-16 h-16 rounded-full mt-auto" />
        <img src={person} alt="" className="absolute left-0 top-10" />
        <img src={man} alt="" className="w-20 h-20 rounded-full mt-4" />
        <img src={man} alt="" className="w-28 h-28 rounded-full" />
      </div>
    </div>
  );
};

export default CarouselFeedback;
