/* eslint-disable @next/next/no-img-element */
"use client"

export default function ActivityCard({ timeframe, title, color, icon, current, previous }) {

  const label = timeframe === "Daily" ? "Yesterday" : timeframe === "Weekly" ? "Last week" : "Last month"
  
  return (
    <div id="activity-card" className={`${color} rounded-3xl w-full h-full md:w-48 md:h-48 flex flex-col overflow-hidden relative transition hover:scale-105`}>
        <img 
          src={icon}
          alt={title}
          className="w-12 md:w-16 absolute -top-1 right-3 opacity-80"
          />
        <div id="activity-card-detail" className="bg-[#1d204b] rounded-t-3xl w-full p-4 mt-8 z-10 flex flex-col flex-1 justify-evenly cursor-pointer hover:bg-[#34397b] transition-colors">
          <div className="flex flex-row justify-between">
            <h2 className="text-sm">{title}</h2>
            <button className="text-zinc-400 hover:text-white text-3xl cursor-pointer relative -top-4">&hellip;</button>
          </div>
          <div className="flex flex-row md:flex-col justify-between items-center md:items-start -mt-4">
            <h1 className="text-md md:text-3xl">{current}hrs</h1>
            <h2 className="text-[10px] md:text-sm text-zinc-400 ">{label} - {previous}hrs</h2>
          </div>
        </div>
      </div>
  )
}