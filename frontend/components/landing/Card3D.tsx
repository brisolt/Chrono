"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Card3DProps {
  title: string;
  items: string[];
  className?: string;
  delay?: number;
}

const Card3D: React.FC<Card3DProps> = ({ title, items, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      className={`w-56 bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="h-1 bg-neutral-900" />
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-indigo-500" />
          <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">
            {title}
          </span>
        </div>
        <div className="space-y-2">
          {items.map((item, i) => (
            <motion.div
              key={i}
              className="p-2.5 rounded-lg bg-neutral-50 border border-neutral-100 text-xs text-neutral-600"
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: delay + 0.1 * (i + 1), ease: [0.22, 1, 0.36, 1] }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Card3D;
