"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type PositionKey = "top" | "right" | "bottom" | "left";

const positionAngles: Record<PositionKey, number> = {
  top: -90,
  right: 0,
  bottom: 90,
  left: 180,
};

const SPEED = 180; // derajat per detik (konstan)

export default function OrbitPro() {
  const [rotation, setRotation] = useState(0);
  const [duration, setDuration] = useState(0.8);

  const handleClick = (pos: PositionKey) => {
    const target = -positionAngles[pos];
    setRotation(target);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-slate-100">
      <motion.div
        transition={{ duration, ease: "easeInOut" }}
        className="relative w-72 h-72 border-2 border-slate-300 rounded-full"
      >
        {Object.entries(positionAngles).map(([key, angle]) => (
          <OrbitItem
            key={key}
            position={key as PositionKey}
            baseAngle={angle}
            rotation={rotation}
            onClick={handleClick}
          />
        ))}
      </motion.div>
    </div>
  );
}

/* ================= ITEM ================= */

function OrbitItem({
  position,
  baseAngle,
  rotation,
  onClick,
}: {
  position: PositionKey;
  baseAngle: number;
  rotation: number;
  onClick: (pos: PositionKey) => void;
}) {
  const angle = baseAngle + rotation;
  const angleRad = (angle * Math.PI) / 180;

  const RADIUS = 144 - 28;
  const x = Math.cos(angleRad) * RADIUS;
  const y = Math.sin(angleRad) * RADIUS;

  const isActive = Math.abs(((angle % 360) + 360) % 360) < 1;

  return (
    <motion.button
      onClick={() => onClick(position)}
      animate={{
        x,
        y,
        scale: isActive ? 1.6 : 1,
        boxShadow: isActive
          ? "0 0 25px rgba(251,191,36,0.8)"
          : "0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="w-14 h-14 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center"
    >
      {position.toUpperCase()}
    </motion.button>
  );
}
