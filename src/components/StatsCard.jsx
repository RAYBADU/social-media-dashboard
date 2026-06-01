import React from "react";
import iconUp from "../assets/icon-up.svg";
import iconDown from "../assets/icon-down.svg";

const StatsCard = ({
  icon,
  username,
  number,
  followers,
  quantity,
  darkMode,
}) => {
  const isPositive = quantity >= 0;
  const trendIcon = isPositive ? iconUp : iconDown;

  return (
    <div
      className={`mx-auto w-80 py-6 rounded-lg shadow-md flex flex-col items-center space-y-4 border-t-4 transition-all duration-300 cursor-pointer ${
        darkMode
          ? "bg-[hsl(228,28%,20%)] text-white"
          : "bg-[hsl(227,47%,96%)] hover:bg-gray-400/10 text-black"
      } ${isPositive ? "border-t-blue-400" : "border-t-[hsl(356,69%,56%)]"}`}
    >
      {/* Username */}
      <div className="flex items-center space-x-4">
        <img src={icon} alt="" />
        <p className="font-semibold text-[hsl(228,12%,44%)]">{username}</p>
      </div>

      {/* Number */}
      <h1 className="text-5xl font-bold">{number}</h1>

      {/* Followers */}
      <p className="tracking-widest uppercase text-sm opacity-70">
        {followers}
      </p>

      {/* Trend */}
      <div className="flex items-center gap-2">
        <img src={trendIcon} alt="" className="w-3" />

        <p
          className={`text-sm font-semibold ${
            isPositive ? "text-[hsl(163,72%,41%)]" : "text-[hsl(356,69%,56%)]"
          }`}
        >
          {Math.abs(quantity)} Today
        </p>
      </div>
    </div>
  );
};

export default StatsCard;
