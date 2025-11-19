import layer from "@/assets/images/Layer_1.png";
import fries from "@/assets/images/fries.png";
import person from "@/assets/images/5.png";
import man from "@/assets/images/person-2.png";
import man2 from "@/assets/images/man2.png";
import woman1 from "@/assets/images/woman1.png";
import woman2 from "@/assets/images/woman2.png";
import woman3 from "@/assets/images/woman3.png";
import chipce from "@/assets/images/Frame 56.png";

const CarouselFeedback = () => {
  return (
    <div className="relative bg-orange flex flex-col-reverse md:flex-row justify-between items-center p-6 rounded-[110px] gap-6 md:gap-0">
      <img
        src={chipce}
        alt="chipse"
        className="absolute -right-15 -top-8 -z-1"
      />
      <div className="bg-white relative flex flex-col gap-2 justify-center items-end w-full md:w-1/2 py-10 px-6 md:px-10  rounded-[110px]">
        <div className="w-full flex justify-between items-center">
          <img src={layer} alt="" className="w-8 md:w-auto" />
          <span className="w-16 md:w-20 h-full px-2 bg-orange rounded-full text-white text-lg md:text-2xl text-center">
            *****
          </span>
        </div>
        <p className="text-end text-[#323232] leading-6 text-sm md:text-base">
          طلبت أونلاين من سفرة، وتوقعت يتأخر أو يوصل بارد… بالعكس، وصل بدري وحار
          كأني آكل داخل المطعم. البرجر خطير، اللحم عصاري والجبنة سايحة، والبطاطس
          مقرمشة مثل ما أحب. من جد يهتمّون بأدق التفاصيل
        </p>
        <p className="font-bold text-base md:text-lg">فهد سالم</p>
        <p className="text-card-title text-sm md:text-base">مدير فني</p>
        <img
          src={fries}
          alt=""
          className="w-20 md:w-30 absolute -bottom-10 -left-3 "
        />
      </div>
      <div className="w-full md:w-1/2 relative flex flex-wrap gap-6 items-start justify-center">
        <div className="flex h-32 md:h-44">
          <img
            src={man}
            alt=""
            className="w-16 md:w-24 h-16 md:h-24 rounded-full self-start"
          />
          <img
            src={woman2}
            alt=""
            className="w-14 md:w-20 h-14 md:h-20 rounded-full ml-12 md:ml-18 mb-3 self-center"
          />
          <img
            src={woman3}
            alt=""
            className="w-16 md:w-24 h-16 md:h-24 rounded-full ml-6 md:ml-10 self-start"
          />
        </div>
        <img
          src={person}
          alt=""
          className="absolute left-0 top-20 md:top-25 w-16 md:w-auto hidden md:block"
        />
        <div className="flex gap-12 md:gap-20">
          <img
            src={woman1}
            alt=""
            className="w-12 md:w-16 h-12 md:h-16 rounded-full self-end"
          />
          <img
            src={man2}
            alt=""
            className="w-20 md:w-26 h-20 md:h-26 rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default CarouselFeedback;
