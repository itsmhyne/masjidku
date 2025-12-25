"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import CountUp from "react-countup";

const statsData = [
  {
    endCountNum: 99,
    endCountText: "+",
    text: "Donatur",
  },
  {
    endCountNum: 10,
    endCountText: "+",
    text: "Program",
  },
  {
    endCountNum: 20,
    endCountText: "+",
    text: "Jamaah",
  },
  {
    endCountNum: 10,
    endCountText: "+",
    text: "Berdiri",
  },
];

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.2 });

  return (
    <div ref={ref} className="mt-16 lg:mt-32 bg-primary py-10 w-full">
      <div className="container mx-auto h-full">
        <div className="text-white flex flex-col items-center text-center justify-between md:flex-row  h-full gap-12">
          {statsData.map((item, index) => {
            return (
              <div className="w-full" key={index}>
                <div className="heading3 font-semibold">
                  {inView && (
                    <CountUp
                      start={0}
                      end={item.endCountNum}
                      delay={0.5}
                      duration={3}
                    />
                  )}
                  <span>{item.endCountText}</span>
                </div>
                <p className="bodymedium">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Stats;
