import { motion } from "motion/react";
import { Link } from "react-router";
import ClassButtonVariant from "../../components/ClassButtonVariant";
import ArrowRight from "../../components/icons/ArrowRight";
import { FormatCounter } from "../../helpers/number";
import { FeaturedProjects } from "../../static-data/project";
import { AnimateFromBottom, AnimateFromLeft } from "../../utils/animate-motion";

const MotionLink = motion.create(Link);

export default function ProjectSection() {
  return (
    <section className="bg-white">
      <div className="container pt-10 pb-20 md:pt-14">
        <div className="w-full">
          <motion.h2
            variants={AnimateFromLeft}
            initial="init"
            whileInView="animate"
            viewport={{ amount: 0.5 }}
            transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
            className="text-start text-3xl font-semibold md:text-center md:uppercase"
          >
            Latest Project
          </motion.h2>
          <div className="mt-6 flex w-full justify-center md:mt-9">
            <div className="flex w-full max-w-5xl flex-col divide-y-2 divide-black border-y-2 border-y-black">
              {FeaturedProjects.map((item, i) => (
                <MotionLink
                  to={"/project/" + item.id}
                  draggable={false}
                  key={i}
                  className="group"
                  variants={AnimateFromBottom}
                  initial="init"
                  whileInView="animate"
                  viewport={{ amount: 0.9 }}
                  transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
                >
                  <div
                    className="flex w-full items-center justify-between px-2 transition duration-100 ease-in-out group-hover:bg-cyan-100 group-active:scale-95 md:px-10"
                    key={item.id + i}
                  >
                    <h3 className="py-2.5 text-xl font-semibold sm:text-2xl md:py-3 xl:py-4 xl:text-3xl">
                      {item.title}
                    </h3>
                    <p className="text-end text-2xl font-semibold tabular-nums sm:text-3xl xl:text-4xl">
                      {FormatCounter(i + 1, 3)}
                    </p>
                  </div>
                </MotionLink>
              ))}
            </div>
          </div>
          <div className="mt-7 flex items-center justify-center md:mt-10">
            <motion.div
              variants={AnimateFromBottom}
              initial="init"
              whileInView="animate"
              viewport={{ amount: 0.5 }}
              transition={{ type: "spring", duration: 0.6, delay: 0.3 }}
            >
              <Link
                to="/project"
                draggable={false}
                className={ClassButtonVariant("secondary")}
              >
                Lihat Lainnya
                <ArrowRight
                  strokeWidth={2}
                  className="ml-1 size-4 transition duration-150 ease-in-out group-hover:translate-x-1.5 md:ml-2 md:size-5"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
