import { motion, type Variants } from "motion/react";
import BadgePrimary from "../../components/Badge";
import CardSoftSkill from "../../components/CardSoftSkill";
import { OtherSkills, ToolLists } from "../../static-data/my-skill";
import { AnimateFromLeft } from "../../utils/animate-motion";

const cardVariants: Variants = {
  initial: {
    y: -40,
    scale: 0.5,
    opacity: 0,
  },
  animate: {
    y: 0,
    scale: 1,
    opacity: 1,
  },
};

const badgeVariants: Variants = {
  initial: {
    scale: 0,
  },
  animate: {
    scale: 1,
  },
};

export default function WorkflowSection() {
  return (
    <section className="bg-yellow-300 pt-10 pb-20">
      <div className="container pt-10 pb-10">
        <div className="flex w-full flex-col md:flex-row md:justify-between">
          <div className="mb-8 basis-3/12 md:mb-0">
            <motion.h2
              variants={AnimateFromLeft}
              initial="init"
              whileInView="animate"
              viewport={{ amount: 0.5 }}
              transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
              className="w-fit border-b-3 border-b-black pr-4 pb-1 text-3xl font-semibold"
            >
              Bidang Lain
            </motion.h2>
            <div className="mt-5 flex flex-row flex-wrap gap-4 md:flex-col">
              {OtherSkills.map((skill, i) => (
                <motion.div
                  key={i}
                  variants={badgeVariants}
                  initial="initial"
                  viewport={{ amount: 0.5 }}
                  whileInView="animate"
                  transition={{
                    type: "spring",
                    duration: 0.6,
                    delay: Math.min(i * 0.2, 0.7),
                  }}
                >
                  <BadgePrimary>{skill}</BadgePrimary>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="grid w-full max-w-4xl basis-9/12 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {ToolLists.slice(0, 6).map((skill, i) => (
              <motion.div
                key={i}
                variants={cardVariants}
                whileInView="animate"
                initial="initial"
                transition={{
                  duration: 0.6,
                  type: "spring",
                  delay: Math.min(i * 0.2, 0.6),
                }}
              >
                <CardSoftSkill skill={skill} subTitle={skill.difficulty} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
