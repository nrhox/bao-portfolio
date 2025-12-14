import { motion } from "motion/react";
import { Link } from "react-router";
import ClassButtonVariant from "../../components/ClassButtonVariant";
import ArrowRight from "../../components/icons/ArrowRight";
import { MySummaryDescription } from "../../static-data/about-me";
import { AnimateFromBottom } from "../../utils/animate-motion";

const sayHallo = "Halo👋, Saya Jalu.";
const greetings = "Salam Kenal.";

export default function HeroSection() {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 pt-10 pb-20 sm:px-8 md:pt-20">
        <div className="flex w-full flex-col items-center justify-between gap-10 md:gap-16 lg:flex-row">
          <div className="w-full lg:basis-8/12">
            <h1 className="mb-5 flex flex-col text-4xl font-bold text-black md:text-5xl xl:text-7xl">
              <motion.span
                variants={AnimateFromBottom}
                initial="init"
                whileInView="animate"
                transition={{ type: "spring", duration: 0.6 }}
              >
                {sayHallo}
              </motion.span>
              <motion.span
                variants={AnimateFromBottom}
                initial="init"
                whileInView="animate"
                transition={{ type: "spring", duration: 0.6, delay: 0.1 }}
              >
                {greetings}
              </motion.span>
            </h1>
            <motion.p
              variants={AnimateFromBottom}
              initial="init"
              whileInView="animate"
              transition={{ type: "spring", duration: 0.6, delay: 0.3 }}
              className="mt-3 text-base/snug text-black md:mt-7 md:text-xl/snug"
            >
              {MySummaryDescription}
            </motion.p>
            <motion.div
              variants={AnimateFromBottom}
              initial="init"
              whileInView="animate"
              transition={{ type: "spring", duration: 0.6, delay: 0.5 }}
              className="mt-7 md:mt-10"
            >
              <Link to="/about" className={ClassButtonVariant("secondary")}>
                Lihat
                <ArrowRight
                  strokeWidth={2}
                  className="ml-1 size-4 transition duration-150 ease-in-out group-hover:translate-x-1.5 md:ml-2 md:size-5"
                />
              </Link>
            </motion.div>
          </div>
          <div className="w-full px-3 lg:basis-5/12 lg:px-0">
            <motion.div
              variants={AnimateFromBottom}
              initial="init"
              whileInView="animate"
              viewport={{ amount: 0.5, once: true }}
              transition={{ type: "spring", duration: 0.6, delay: 0.3 }}
              className="aspect-16/12 w-full items-center justify-center overflow-hidden rounded-xl border-2 border-black bg-gray-200"
            >
              <img
                draggable={false}
                src={"https://ik.imagekit.io/bakultahu/nrhox-face.jpg"}
                alt={"image"}
                className="w-full object-cover object-center select-none"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
