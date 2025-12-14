import { motion } from "motion/react";
import { AnimateFromLeft, AnimateFromRight } from "../../utils/animate-motion";

export const AccentBlocks = () => (
  <div className="grid grid-cols-2 gap-4">
    <motion.div
      variants={AnimateFromLeft}
      initial="init"
      whileInView="animate"
      viewport={{ amount: 0.5, once: true }}
      transition={{ type: "spring", duration: 0.6 }}
      className="h-24 rounded-xl border-2 border-black bg-green-400"
    />
    <motion.div
      variants={AnimateFromRight}
      initial="init"
      whileInView="animate"
      viewport={{ amount: 0.5, once: true }}
      transition={{ type: "spring", duration: 0.6 }}
      className="h-24 rounded-xl border-2 border-black bg-yellow-400"
    />
  </div>
);
