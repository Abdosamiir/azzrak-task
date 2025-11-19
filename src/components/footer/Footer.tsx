import logo from "@/assets/images/logo-white.png";
import mada from "@/assets/images/mada.png";
import paypal from "@/assets/images/paypal.png";
import master from "@/assets/images/master.png";
import visa from "@/assets/images/visa.png";
import vat from "@/assets/images/vat.png";
import pizza from "@/assets/images/Group-right.png";
import photoCenter from "@/assets/images/pizza-ingredients.png";
import groupLeft from "@/assets/images/Group-left.png";
import { Facebook, Instagram, Mail, Phone, Smartphone } from "lucide-react";

const Footer = () => {
  return (
    <div className="relative bg-dark-green min-h-135 flex flex-col justify-center gap-6 md:gap-10 px-4 sm:px-8 md:px-20 lg:px-40 py-10 md:py-0 mt-30">
      <img
        src={pizza}
        alt="pizza"
        className="w-12 md:w-18 absolute top-0 right-0"
      />
      <img
        src={photoCenter}
        alt="pizza"
        className="hidden md:block w-40 lg:w-50 absolute top-0 left-1/2 transform -translate-x-1/2"
      />
      <div className="flex items-center">
        <div className="w-1/2 h-px bg-[#A1A1A1] mr-3 md:mr-5"></div>
        <img src={logo} alt="Logo" className="w-40 sm:w-20 md:w-auto" />
        <div className="w-1/2 h-px bg-[#A1A1A1] ml-3 md:ml-5"></div>
      </div>
      <div className="flex flex-col-reverse md:flex-row md:justify-around  gap-8 md:gap-4 mt-6 md:mt-10 items-center md:items-start">
        <div className="text-[#A1A1A1]">
          <h1 className="footer-h1">تابعنا علي</h1>
          <div className="flex gap-4 mt-5 justify-center">
            <Facebook className="border rounded-md text-center align-baseline" />
            <Instagram className="border rounded-md text-center align-baseline" />
          </div>
        </div>
        <div className="text-[#A1A1A1]">
          <h1 className="footer-h1">تواصل معنا</h1>
          <ul className="footer-ul">
            <li className="footer-li">
              009612345678932 <Smartphone className="text-orange" />
            </li>
            <li className="footer-li">
              009612345678932 <Phone className="text-orange" fill="#FF9924" />
            </li>
            <li className="footer-li">
              https://salla.sa <Mail className="text-orange" />
            </li>
          </ul>
        </div>
        <div className="text-[#A1A1A1]">
          <h1 className="footer-h1">روابط مهمة</h1>
          <ul className="footer-ul">
            <li className="footer-li">سياسه الخصوصية</li>
            <li className="footer-li">الشحن والاسترجاع</li>
            <li className="footer-li">الشروط والأحكام</li>
            <li className="footer-li">الدعم الفني</li>
          </ul>
        </div>
        <div className="text-[#A1A1A1]">
          <h1 className="footer-h1">حسابي</h1>
          <ul className="footer-ul">
            <li className="footer-li">حسابي</li>
            <li className="footer-li">طلباتى</li>
            <li className="footer-li">سلة المشتريات</li>
            <li className="footer-li">المفضلة</li>
          </ul>
        </div>
      </div>

      <div className="text-[#A1A1A1] p-4 flex flex-col-reverse md:flex-row justify-between items-center gap-4 md:gap-0 border-t border-[#A1A1A1]">
        <div className="flex gap-2 md:gap-3 flex-wrap justify-center">
          <img src={mada} alt="" className="h-6 md:h-auto" />
          <img src={paypal} alt="" className="h-6 md:h-auto" />
          <img src={master} alt="" className="h-6 md:h-auto" />
          <img src={visa} alt="" className="h-6 md:h-auto" />
        </div>
        <p className="hidden md:block text-sm md:text-base  text-center">
          جميع الحقوق محفوظة
        </p>
        <p className="inline-flex justify-center items-center gap-1 text-sm md:text-base text-center">
          الرقم الضريبي :546897552{" "}
          <img src={vat} alt="" className="h-5 md:h-auto" />
        </p>
      </div>
      <img
        src={groupLeft}
        alt=""
        className="w-12 md:w-18 absolute bottom-40  md:bottom-0 left-0"
      />
    </div>
  );
};

export default Footer;
