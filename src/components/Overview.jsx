import React from "react";
import iconUp from "../assets/icon-up.svg";
import iconDown from "../assets/icon-down.svg";

const Overview = ({ title, number, icon, percent, darkMode }) => {
  const isPositive = percent >= 0;
  const trendIcon = isPositive ? iconUp : iconDown;

  return (
    <div
      className={`rounded py-6 px-6 shadow-md transition-colors duration-300 cursor-pointer ${
        darkMode
          ? "bg-[hsl(228,28%,20%)] text-white"
          : "bg-[hsl(227,47%,96%)] hover:bg-gray-400/10 text-black"
      }`}
    >
      <div className="flex justify-between">
        <p className="font-semibold opacity-70">{title}</p>
        <img src={icon} alt="" />
      </div>

      <div className="flex justify-between mt-8 items-center">
        <p className="text-3xl font-bold">{number}</p>

        <div className="flex items-center gap-2">
          <img src={trendIcon} alt="" className="w-3" />

          <p
            className={`font-bold ${
              isPositive ? "text-[hsl(163,72%,41%)]" : "text-[hsl(356,69%,56%)]"
            }`}
          >
            {percent}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default Overview;
