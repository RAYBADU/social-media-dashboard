import React, { useState } from "react";
import StatsCard from "./components/StatsCard";
import facebook from "./assets/icon-facebook.svg";
import twitter from "./assets/icon-twitter.svg";
import instagram from "./assets/icon-instagram.svg";
import youtube from "./assets/icon-youtube.svg";
import Overview from "./components/Overview";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  const statData = [
    {
      id: 1,
      icon: facebook,
      username: "@nathanf",
      number: 1987,
      followers: "followers",
      quantity: 12,
    },
    {
      id: 2,
      icon: twitter,
      username: "@nathanf",
      number: 1044,
      followers: "followers",
      quantity: 99,
    },
    {
      id: 3,
      icon: instagram,
      username: "@realnathanf",
      number: "11k",
      followers: "followers",
      quantity: 1099,
    },
    {
      id: 4,
      icon: youtube,
      username: "Nathan F",
      number: 8239,
      followers: "subscribers",
      quantity: -144,
    },
  ];

  const OverviewData = [
    { id: 1, title: "Page Views", number: 87, icon: facebook, percent: 3 },
    { id: 2, title: "Likes", number: 52, icon: facebook, percent: -2 },
    { id: 3, title: "Likes", number: 5462, icon: instagram, percent: -2257 },
    {
      id: 4,
      title: "Profile Views",
      number: "52k",
      icon: instagram,
      percent: -1375,
    },
    { id: 5, title: "Retweets", number: 117, icon: twitter, percent: 303 },
    { id: 6, title: "Likes", number: 507, icon: twitter, percent: 553 },
    { id: 7, title: "Likes", number: 107, icon: youtube, percent: -19 },
    { id: 8, title: "Likes", number: 1407, icon: youtube, percent: -12 },
  ];

  return (
    <section
      className={`min-h-screen py-10 px-5 md:px-10 lg:px-20 transition-colors duration-300 ${
        darkMode
          ? "bg-[hsl(230,17%,14%)] text-white"
          : "bg-[hsl(227,47%,96%)] text-[hsl(230,17%,14%)]"
      }`}
    >
      {/* Header */}
      <h1 className="text-2xl md:text-3xl font-bold">Social Media Dashboard</h1>

      <p className="text-[hsl(228,12%,44%)] font-semibold">
        Total Followers : 23,004
      </p>

      <hr className="mt-4 border-gray-400" />

      {/* Toggle */}
      <div className="flex items-center justify-between mt-4 font-semibold">
        <p>Dark Mode</p>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="sr-only peer"
          />

          <div className="w-14 h-8 bg-gray-300 rounded-full peer-checked:bg-pink-400 transition-colors"></div>

          <div className="absolute left-1 top-1.2 w-6 h-5 bg-white rounded-full shadow-md transition-transform peer-checked:translate-x-6"></div>
        </label>
      </div>

      {/* Stats Cards */}
      <div className="mt-10 flex flex-wrap gap-4">
        {statData.map((stat) => (
          <StatsCard
            key={stat.id}
            icon={stat.icon}
            username={stat.username}
            number={stat.number}
            followers={stat.followers}
            quantity={stat.quantity}
            darkMode={darkMode}
          />
        ))}
      </div>

      {/* Overview */}
      <h1 className="text-xl font-bold mt-10 text-[hsl(228,12%,44%)]">
        Overview - Today
      </h1>

      <div className="mt-5 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {OverviewData.map((data) => (
          <Overview
            key={data.id}
            title={data.title}
            number={data.number}
            icon={data.icon}
            percent={data.percent}
            darkMode={darkMode}
          />
        ))}
      </div>
    </section>
  );
};

export default App;
