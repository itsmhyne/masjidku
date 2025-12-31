import Image from "next/image";
import PreTitle from "./pre-title";
import Button from "./button";

import { motion } from "motion/react";
import { slide } from "@/lib/motion";

const About = () => {
  return (
    <section id="about" className="container mx-auto pt-16 px-4 lg:px-0">
      <div className="flex flex-col gap-12 lg:gap-0 lg:flex-row lg:items-center">
        <motion.div
          variants={slide({ direction: "left", duration: 0.8, distance: 30 })}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.8 }}
          className="flex-1"
        >
          <div className="max-w-135">
            <PreTitle text={"Tentang Kami"} center={""} />
            <h2 className="heading2 font-bold mb-6">
              Kami memfokuskan kenyamanan jamaah dalam beribadah.
            </h2>
            <p className="mb-11 bodysmall">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe qui
              optio accusantium vitae, autem, culpa provident debitis nemo
              aspernatur itaque eius illo molestias consectetur ipsam tempora
              soluta repellat aliquam nesciunt rem ipsum placeat facilis.
              Perferendis veritatis ipsa cum soluta voluptates delectus natus
              unde nesciunt blanditiis quibusdam, deserunt quasi nostrum ea.
            </p>
            <div className="w-max flex flex-col text-right mb-10">
              <Image
                src={"/assets/img/about/signature.svg"}
                width={100}
                height={38}
                alt={"ttd"}
              />
              <p className="inputtext">Takmir Masjid Al-Ikhlas</p>
            </div>
          </div>
          <Button text="Hubungi Kami" />
        </motion.div>
        <motion.div
          variants={slide({ direction: "right", duration: 0.8, distance: 30 })}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.8 }}
          className="flex-1 lg:flex lg:justify-center"
        >
          <div className="lg:w-111 h-123.25 relative">
            <div className="hidden l lg:flex w-111 h-123.25 bg-chart-5 absolute -top-4 -left-4 -z-10"></div>
            <Image
              src={"/assets/img/about/img.jpg"}
              width={444}
              height={493}
              alt="about"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
