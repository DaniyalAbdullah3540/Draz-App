import { countries } from "../constant/constant";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="bg-gray-300">
      <div className=" bg-white  mx-6 rounded-md">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex justify-between items-center">
          {/* Left */}
          <div>
            <h3 className="text-[16px] font-medium text-gray-800 mb-3">
              Daraz International
            </h3>

            <div className="flex items-center gap-6 text-[14px] text-gray-700">
              {countries.map((country, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 cursor-pointer hover:text-orange-500 transition"
                >
                  <img
                    src={country.flag}
                    alt={country.name}
                    className="w-7 h-7 rounded-full border object-cover"
                  />
                  {country.name}
                </div>
              ))}
            </div>
          </div>
          {/* Right */}
          <div>
            <h3 className="text-[16px] font-medium text-gray-800 mb-3 ">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center cursor-pointer hover:text-gray-400 transition">
                <FaFacebookF size={14} />
              </div>
              <div className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center cursor-pointer hover:text-gray-400 transition">
                <FaXTwitter size={14} />
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white flex items-center justify-center cursor-pointer hover:text-gray-400 transition">
                <FaInstagram size={14} />
              </div>

              <div className="w-9 h-9 rounded-full bg-[#FF0000] text-white flex items-center justify-center cursor-pointer hover:text-gray-400 transition">
                <FaYoutube size={14} />
              </div>
            </div>
          </div>
        </div>
        <div className="border-t text-center text-[13px] text-gray-500 py-3">
          © Daraz 2026
        </div>
      </div>
    </div>
  );
};

export default Footer;
