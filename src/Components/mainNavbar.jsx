import React, { useState } from "react";

import { ShoppingCart, Search } from "lucide-react";

import logo from "../assets/images/logo.png";

const MainNavbar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch(searchTerm.trim(), true);
    }
  };

  return (
    <div className="bg-[#f85606] sticky top-0 z-50 shadow-sm">
      <div className="max-w-300 mx-auto flex items-center justify-between py-6 px-0">
        <div className="w-32 cursor-pointer">
          <img src={logo} alt="Logo" className="w-32 object-contain" />
        </div>

        <div className="flex w-[630px] bg-white rounded-sm overflow-hidden">
          <input
            type="text"
            placeholder="Search in Daraz"
            className="grow px-4 py-2 text-sm outline-none"
            value={searchTerm}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
          />

          <button
            className="bg-[#ffe1d2] px-4 py-4 flex items-center justify-center hover:bg-[#ffd0bb] transition"
            onClick={() => onSearch(searchTerm.trim(), true)}
          >
            <Search size={20} className="text-[#f85606]" />
          </button>
        </div>

        <div className="relative text-white cursor-pointer mr-65">
          <ShoppingCart size={30} />
        </div>
      </div>
    </div>
  );
};

export default MainNavbar;
