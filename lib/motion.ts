import { Variants } from "motion/react";

export const fadeUp = (duration = 0.5): Variants => ({
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration,
      ease: "easeOut",
    },
  },
});

export const fadeIn = (duration = 0.5): Variants => ({
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      duration: duration,
    },
  },
});

type SlideOptions = {
  direction?: "left" | "right";
  distance?: number;
  duration?: number;
  delay?: number;
};

export const slide = ({
  direction = "left",
  distance = 20,
  duration = 0.7,
  delay = 0,
}: SlideOptions = {}): Variants => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -distance : distance,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration,
      delay,
      ease: "linear",
    },
  },
});
