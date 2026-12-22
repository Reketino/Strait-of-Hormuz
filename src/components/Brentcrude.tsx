"use client";

import { useEffect, useState } from "react";

type Props = {
  price: number;
  change: number;
};

export default function Oil({ price, change }: Props) {
  const isUp = change > 0;
  const isDown = change < 0;
  const isBigMove = Math.abs(change) > 2;

   const formattedChange = `${change >= 0 ? "+" : ""}${change.toFixed(2)}`;

   const priceAnimation = isUp
   ? "animate-[flash-green_0.8s_ease]"
   : isDown
   ? "animate-[flash-red_0.8s_ease]"
   : "";
  
  return (
    <section className="mt-6 text-center">
      <p className="text-xs text-gray-500 uppercase tracking-wide">
        Brent Crude
      </p>

      <p
        className={`text-3xl font-bold transition-all duration-300 
          ${isBigMove ? "text-yellow-300" : ""} 
          ${priceAnimation}
          `}
      >
        {'$' + price.toFixed(2)}
      </p>

      <p
        className={`text-sm flex items-center justify-center gap-1 
          ${isUp ? "text-green-400" : ""} 
          ${isDown ? "text-red-400 animate-[shake_0.3s_ease-in-out]" : ""} 
          ${!isUp && !isDown ? "text-gray-400" : ""}`}
      >
        <span className={isUp ? "animate-pulse" : ""}>
          {isUp ? "▲" : isDown ? "▼" : "-"}
        </span>

        {formattedChange}

        {isBigMove && <span className="text-yellow-300 text-xs">⚡</span>}
      </p>
    </section>
  );
}
