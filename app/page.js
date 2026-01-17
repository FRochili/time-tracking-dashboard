"use client";
import { useState } from "react";
import ProfileCard from "./ProfileCard"
import ActivityCard from "./ActivityCard"


export default function Home() {
  const [timeframe, setTimeframe] = useState("Daily");

  const activities = [
    {
      title: "Work",
      color: "bg-orange-400",
      icon: "/images/icon-work.svg",
      data: { Daily: { c: 5, p: 7 }, Weekly: { c: 32, p: 36 }, Monthly: { c: 103, p: 128 } }
    },
    {
      title: "Play",
      color: "bg-blue-400",
      icon: "/images/icon-play.svg",
      data: { Daily: { c: 1, p: 2 }, Weekly: { c: 10, p: 8 }, Monthly: { c: 23, p: 29 } }
    },
    {
      title: "Study",
      color: "bg-red-400",
      icon: "/images/icon-study.svg",
      data: { Daily: { c: 0, p: 1 }, Weekly: { c: 4, p: 7 }, Monthly: { c: 13, p: 19 } }
    },
    {
      title: "Exercise",
      color: "bg-green-400",
      icon: "/images/icon-exercise.svg",
      data: { Daily: { c: 1, p: 1 }, Weekly: { c: 4, p: 5 }, Monthly: { c: 1, p: 18 } }
    },
    {
      title: "Social",
      color: "bg-purple-400",
      icon: "/images/icon-social.svg",
      data: { Daily: { c: 1, p: 3 }, Weekly: { c: 5, p: 10 }, Monthly: { c: 21, p: 23 } }
    },
    {
      title: "Self care",
      color: "bg-yellow-400",
      icon: "/images/icon-self-care.svg",
      data: { Daily: { c: 0, p: 1 }, Weekly: { c: 2, p: 2 }, Monthly: { c: 7, p: 11 } }
    },
  ]

  return (
    <main className="min-h-screen bg-zinc-950 p-6 flex justify-center items-center">
      <div className="bg-yelow-500 grid grid-cols-1 md:grid-cols-4 w-auto max-w-5xl gap-4">
        <div className="md:row-span-2">
          <ProfileCard timeframe={timeframe} setTimeframe={setTimeframe} />
        </div>

        <div className=" grid grid-cols-1 md:grid-cols-3 md:col-span-3 gap-4">
          {activities.map((item) => (
            <ActivityCard 
              key = {item.title}
              timeframe={timeframe}
              title={item.title}
              color={item.color}
              icon={item.icon}
              current={item.data[timeframe].c}
              previous={item.data[timeframe].p}
            />
          ))}
        </div>
      </div>
    </main>
  );
}