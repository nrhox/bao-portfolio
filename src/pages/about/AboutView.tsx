import { motion } from "motion/react";
import BadgePrimary from "../../components/Badge";
import CardContact from "../../components/CardContact";
import CardSoftSkill from "../../components/CardSoftSkill";
import { SplitParagraph } from "../../helpers/text";
import { DescriptionMe, Filosofi } from "../../static-data/about-me";
import { Contacts } from "../../static-data/medsos";
import { OtherSkills, ToolLists } from "../../static-data/my-skill";
import {
  AnimateFromBottom,
  AnimateFromLeft,
  AnimateFromRight,
  AnimateFromSmall,
} from "../../utils/animate-motion";
import { AccentBlocks } from "./AccentBlocks";
import SectionWrapper from "./SectionWrapper";

export default function AboutView() {
  return (
    <div>
      <div className="container mx-auto flex flex-col gap-14 py-10">
        <section className="flex w-full flex-col items-center justify-between gap-10 md:gap-16 lg:flex-row">
          <div className="w-full lg:basis-8/12">
            <h1 className="mb-5 text-4xl font-bold text-black md:text-5xl xl:text-7xl">
              <motion.span
                variants={AnimateFromLeft}
                initial="init"
                whileInView="animate"
                viewport={{ amount: 0.5, once: true }}
                transition={{ type: "spring", duration: 0.6 }}
                className="block"
              >
                Halo👋, Saya Jalu.
              </motion.span>
              <motion.span
                variants={AnimateFromBottom}
                initial="init"
                whileInView="animate"
                viewport={{ amount: 0.5, once: true }}
                transition={{ type: "spring", duration: 0.6, delay: 0.1 }}
                className="block"
              >
                Salam Kenal.
              </motion.span>
            </h1>

            <div className="mt-3 space-y-2">
              {SplitParagraph(DescriptionMe).map((text, i) => (
                <motion.p
                  key={i}
                  variants={AnimateFromLeft}
                  initial="init"
                  whileInView="animate"
                  viewport={{ amount: 0.5, once: true }}
                  transition={{
                    type: "spring",
                    duration: 0.6,
                    delay: i * 0.1 + 0.4,
                  }}
                  className="text-justify indent-8 text-base/snug text-black md:mt-7 md:text-xl/snug"
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </div>

          <div className="flex basis-5/12 flex-col gap-4">
            <motion.div
              variants={AnimateFromBottom}
              initial="init"
              whileInView="animate"
              viewport={{ amount: 0.5, once: true }}
              transition={{ type: "spring", duration: 0.6, delay: 0.3 }}
              className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border-2 border-black bg-gray-200"
            >
              <img
                draggable={false}
                src={
                  "https://ik.imagekit.io/bakultahu/1000276872.jpg?updatedAt=1765174986988"
                }
                alt={"image"}
                className="w-full object-cover object-center select-none"
              />
            </motion.div>

            <AccentBlocks />
          </div>
        </section>

        <SectionWrapper title="Menguasai">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {ToolLists.map((tech, i) => (
              <motion.div
                key={i}
                variants={AnimateFromBottom}
                initial="init"
                whileInView="animate"
                viewport={{ amount: 0.4, once: true }}
                transition={{
                  type: "spring",
                  duration: 0.6,
                  delay: Math.min(i * 0.1 + 0.1, 0.1 + 0.2),
                }}
              >
                <CardSoftSkill skill={tech} />
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper title="Skill lainnya">
          <div className="flex flex-row flex-wrap gap-3">
            {OtherSkills.map((skill, i) => (
              <motion.div
                key={i}
                variants={AnimateFromSmall}
                initial="init"
                whileInView="animate"
                viewport={{ amount: 0.4, once: true }}
                transition={{
                  type: "spring",
                  duration: 0.6,
                  delay: Math.min(i * 0.1 + 0.2, 0.14 + 0.2),
                }}
              >
                <BadgePrimary>{skill}</BadgePrimary>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>

        <SectionWrapper title="Kontak">
          <motion.p
            variants={AnimateFromBottom}
            initial="init"
            whileInView="animate"
            viewport={{ amount: 0.4, once: true }}
            transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl"
          >
            Mau kolaborasi 🤝? Gasskeun ✨, langsung saja hubungin akun media
            sosial saya 🚀
          </motion.p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 md:mt-8 md:gap-12 lg:grid-cols-3 xl:grid-cols-4">
            {Contacts.map((item, i) => (
              <motion.a
                variants={AnimateFromRight}
                initial="init"
                whileInView="animate"
                viewport={{ amount: 0.4, once: true }}
                transition={{
                  type: "spring",
                  duration: 0.6,
                  delay: i * 0.2 + 0.2,
                }}
                href={item.to}
                target="_blank"
                key={i}
                draggable={false}
              >
                <CardContact
                  icon={item.icon}
                  subTitle={item.subtitle}
                  title={item.title}
                />
              </motion.a>
            ))}
          </div>

          <motion.p
            variants={AnimateFromLeft}
            initial="init"
            whileInView="animate"
            viewport={{ amount: 0.4, once: true }}
            transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
            className="mt-10 max-w-xl border-l-4 border-l-black py-2 pl-4 text-justify indent-5 text-lg text-black italic"
          >
            {Filosofi}
          </motion.p>

          <motion.p
            variants={AnimateFromRight}
            initial="init"
            whileInView="animate"
            viewport={{ amount: 0.4, once: true }}
            transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
            className="mt-7 text-center text-base italic md:text-lg"
          >
            Senang betemu kalian, Saya masih baru didunia programming
          </motion.p>
        </SectionWrapper>
      </div>
    </div>
  );
}
