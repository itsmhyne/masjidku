"use client";
import Button from "./button";

export default function Hero() {
  return (
    <div id="home">
      <section className="h-[70vh] bg-hero relative">
        {/* overlay */}
        <div className="absolute inset-0 bg-linear-to-l from-black/0 via-black/50 to-black/70 z-10"></div>
        <div className="container mx-auto h-full flex items-center px-0 md:px-12.5">
          <div className="z-20 text-white text-center lg:text-left mx-auto lg:mx-0 flex flex-col items-center lg:items-start max-w-152">
            <h1 className="heading1 text-white font-bold mb-4">
              <span className="text-chart-5">Rumah Allah,</span> Rumah Kedamaian
            </h1>
            <p className="bodysmall text-white mb-9">
              Tempat terbaik untuk bersujud, menenangkan hati, dan mendekatkan
              diri kepada Allah dalam suasana penuh ketenangan dan keberkahan.
            </p>
            <div>
              <Button text="Program Kami" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
// Author : M. Hamdan Yusuf 😎
