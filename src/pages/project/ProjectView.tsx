import { motion } from "motion/react";
import { Link } from "react-router";
import CardProject from "../../components/CardProject";
import { MyProjects } from "../../static-data/project";
import { AnimateFromBottom } from "../../utils/animate-motion";

const MotionLink = motion.create(Link);

export default function ProjectView() {
  return (
    <div className="container min-h-screen pt-5 pb-10">
      <div>
        <motion.h1
          variants={AnimateFromBottom}
          initial="init"
          whileInView="animate"
          viewport={{ amount: 0.1, once: true }}
          transition={{ type: "spring", duration: 0.6 }}
          className="mb-8 text-3xl font-semibold"
        >
          Proyek Saya
        </motion.h1>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {MyProjects.map((project, i) => (
          <MotionLink
            variants={AnimateFromBottom}
            initial="init"
            whileInView="animate"
            viewport={{ amount: 0.4, once: true }}
            transition={{
              type: "spring",
              duration: 0.6,
              delay: Math.min(i * 0.1 + 0.2, 0.14 + 0.2),
            }}
            to={"/project/" + project.id}
            key={project.id}
          >
            <CardProject data={project} />
          </MotionLink>
        ))}
      </div>
    </div>
  );
}
