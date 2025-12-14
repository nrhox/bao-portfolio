import { motion } from "motion/react";
import type { ReactNode } from "react";
import { AnimateFromLeft } from "../../utils/animate-motion";

type tProps = {
  title: string;
  children: ReactNode;
};

export default function SectionWrapper({ children, title }: tProps) {
  return (
    <section className="flex flex-col">
      <motion.h2
        variants={AnimateFromLeft}
        initial="init"
        whileInView="animate"
        viewport={{ amount: 0.4, once: true }}
        transition={{ type: "spring", duration: 0.6 }}
        className="mb-4 text-2xl font-semibold text-gray-900 md:text-3xl"
      >
        {title}
      </motion.h2>
      {children}
    </section>
  );
}
