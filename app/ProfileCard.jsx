/* eslint-disable @next/next/no-img-element */
"use client"

export default function ProfileCard({ timeframe, setTimeframe }) {
  
  const timeframeList = ["Daily", "Weekly", "Monthly"];

  return (
    <div id="profile-card" className="bg-indigo-900 rounded-xl w-full h-auto md:w-48 md:h-100 pb-4 md:pb-8 flex flex-col gap-4">
        <div id="profile-card-name" className="bg-indigo-700 rounded-xl p-4 md:p-8 flex md:flex-col gap-4">
          <img 
          src="/images/image-jeremy.png"
          alt="Jeremy profile picture"
          className="w-10 h-10 md:w-20 md:h-20 rounded-full border-2 border-white"
          />
          <div className="flex flex-col">
            <h2 className="text-xs md:text-sm">Report for</h2>
            <h1 className="text-md md:text-3xl">Jeremy Robson</h1>
          </div>
        </div>
        <ul className="list-none px-4 md:px-8 h-full w-auto flex md:flex-col justify-between text-xs md:text-base">
          {timeframeList.map((item)=> (
            <li
              key={item}
              className={`cursor-pointer transition-colors ${
                timeframe === item ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
              onClick={() => setTimeframe(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
  )
}