import {
  Clock4,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  PhoneCall,
} from "lucide-react";

const TopHeader = () => {
  return (
    <div className="bg-dark-green text-white p-2 flex justify-between items-center text-sm">
      <div className="flex items-center">
        <div className="flex items-center gap-4">
          <Facebook className="border rounded-full text-center align-baseline p-0.5 " />
          <Instagram className=" border rounded-full text-center align-baseline p-0.5" />
        </div>
        <p className="inline-flex gap-2  border-l-2 border-white pl-4 ml-4">
          +922 254 548 524 <PhoneCall className="text-orange" />
        </p>
      </div>

      <div className=" flex flex-row-reverse justify-center items-center">
        <p className="inline-flex gap-2 border-l-2 border-white pl-4 ml-4">
          السعودية, الرياض <MapPin className="text-orange" />
        </p>
        <p className="inline-flex gap-2 border-l-2 border-white pl-4 ml-4">
          info@sofrah.com <Mail className="text-orange" />
        </p>
        <p className="inline-flex gap-2">
          مفتوح في مواقيت العمل 9:00 صباحاً الي 10:00 مساءً
          <Clock4 className="text-orange" />
        </p>
      </div>
    </div>
  );
};

export default TopHeader;
