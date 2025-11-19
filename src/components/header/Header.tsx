import logo from "@/assets/images/logo.png";
import vectorRight from "@/assets/images/Vector.png";
import { Heart, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="relative flex items-center justify-between p-4 md:px-40">
        <div className="flex gap-2 items-center">
          <Menu
            className="block md:hidden cursor-pointer"
            onClick={() => setIsMenuOpen(true)}
          />
          <User className="icon-btn" />
          <ShoppingCart className="icon-btn" />
          <Heart className="hidden md:block icon-btn" />
          <Search className="icon-btn" />
        </div>

        <ul className="hidden md:flex gap-8">
          <li className="cursor-pointer">المدونة</li>
          <li className="cursor-pointer">العروض والخصومات</li>
          <li className="cursor-pointer">قائمة الطعام</li>
          <li className="cursor-pointer">الاطباق الرئيسية</li>
          <li className="cursor-pointer">الرئيسية</li>
        </ul>
        <div className="flex items-center">
          <img src={logo} alt="Logo" className="w-30 mr-3" />
          <img
            src={vectorRight}
            alt="vector"
            className="hidden md:block absolute right-0 ml-5"
          />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 z-50 md:hidden ${
          isMenuOpen ? "visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed top-0 right-0 h-full w-3/4 bg-white shadow-lg p-6 transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-8">
            <X
              className="cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            />
            <img src={logo} alt="Logo" className="w-24" />
          </div>
          <ul className="flex flex-col gap-6 text-right text-lg">
            <li
              className="cursor-pointer hover:text-orange border-b pb-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              الرئيسية
            </li>
            <li
              className="cursor-pointer hover:text-orange border-b pb-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              الاطباق الرئيسية
            </li>
            <li
              className="cursor-pointer hover:text-orange border-b pb-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              قائمة الطعام
            </li>
            <li
              className="cursor-pointer hover:text-orange border-b pb-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              العروض والخصومات
            </li>
            <li
              className="cursor-pointer hover:text-orange border-b pb-3 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              المدونة
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
