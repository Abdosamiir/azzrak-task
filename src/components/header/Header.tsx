import logo from "@/assets/images/logo.png";
import vectorRight from "@/assets/images/Vector.png";
import { Heart, Search, ShoppingCart, User } from "lucide-react";
const Header = () => {
  return (
    <div className=" flex items-center justify-between p-4 ">
      <div className="flex gap-2 items-center">
        <User className="icon-btn" />
        <ShoppingCart className="icon-btn" />
        <Heart className="icon-btn" />
        <Search className="icon-btn" />
      </div>

      <ul className="flex gap-8">
        <li className="cursor-pointer">المدونة</li>
        <li className="cursor-pointer">العروض والخصومات</li>
        <li className="cursor-pointer">قائمة الطعام</li>
        <li className="cursor-pointer">الاطباق الرئيسية</li>
        <li className="cursor-pointer">الرئيسية</li>
      </ul>
      <div className="flex items-center">
        <img src={logo} alt="Logo" />
        <img src={vectorRight} alt="" className="" />
      </div>
    </div>
  );
};

export default Header;
