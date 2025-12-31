"use client";
import Button from "./button";
import { motion } from "motion/react";
import { fadeUp } from "@/lib/motion";

export default function Hero() {
  return (
    <div id="home">
      <section className="h-[70vh] bg-hero relative">
        {/* overlay */}
        <div className="absolute inset-0 bg-linear-to-l from-black/0 via-black/50 to-black/70 z-10"></div>
        <div className="container mx-auto h-full flex items-center px-0 md:px-12.5">
          <div className="z-20 text-white text-center lg:text-left mx-auto lg:mx-0 flex flex-col items-center lg:items-start max-w-152">
            <motion.h1
              variants={fadeUp(0.8)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.8 }}
              className="heading1 text-white font-bold mb-4"
            >
              <span className="text-chart-5">Rumah Allah,</span> Rumah Kedamaian
            </motion.h1>
            <motion.p
              variants={fadeUp(1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.8 }}
              className="bodysmall text-white mb-9"
            >
              Tempat terbaik untuk bersujud, menenangkan hati, dan mendekatkan
              diri kepada Allah dalam suasana penuh ketenangan dan keberkahan.
            </motion.p>
            <motion.div
              variants={fadeUp(1.2)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.8 }}
            >
              <Button text="Program Kami" />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
// Author : M. Hamdan Yusuf 😎
