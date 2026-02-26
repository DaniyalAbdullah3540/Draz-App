import { NAV_ITEMS} from"../constant/constant.js";

const TopNavbar = () => {
  return (
    <div className="bg-[#f85606] text-white text-[12px] font-bold">
      <div className="max-w-300 mx-auto flex justify-end items-center gap-6 py-1 px-3 font-medium ">
        {NAV_ITEMS.map((item, index) => (
          <p
            key={index}
            className="cursor-pointer transition-all duration-200 hover:text-gray-300"
          >
            {item}
          </p>
        ))}
      </div>
    </div>
  );
};

export default TopNavbar;
