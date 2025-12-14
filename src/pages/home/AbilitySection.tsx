import { motion, stagger, type Variants } from "motion/react";
import { Filosofi } from "../../static-data/about-me";
import { Abilities } from "../../static-data/my-skill";
import { AnimateFromBottom } from "../../utils/animate-motion";

function CardBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={AnimateFromBottom}
      initial="init"
      whileInView="animate"
      transition={{ type: "spring", duration: 0.6 }}
      viewport={{ amount: 1 }}
      exit="exit"
      className="flex h-fit flex-col rounded-xl border-2 border-black bg-white px-4 pt-2 pb-4 sm:px-6 sm:pt-4 sm:pb-8"
    >
      <h2 className="text-xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-2 sm:mt-4">{children}</div>
    </motion.div>
  );
}

const banner: Variants = {
  animate: {
    transition: {
      delayChildren: stagger(0.4, { startDelay: 0.1 }),
    },
  },
};

function SkillItem({ text }: { text: string }) {
  return (
    <div className="flex">
      <div className="-mt-0.5 mr-3 sm:mt-0.5">
        <div className="aspect-square rounded-full border border-black bg-fuchsia-200 p-1 shadow-[1px_1px_#000000]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="size-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 12.75 6 6 9-13.5"
            />
          </svg>
        </div>
      </div>
      <div className="text-justify text-sm/tight sm:text-lg/tight">{text}</div>
    </div>
  );
}

export default function AbilitySection() {
  return (
    <section className="bg-white">
      <div className="container py-10 sm:py-20">
        <div className="flex">
          <motion.div
            variants={banner}
            whileInView="animate"
            animate="animate"
            className="flex flex-col gap-5 md:flex-row"
          >
            <div className="flex basis-4/10 flex-col gap-5">
              <CardBlock title="Kemampuan saya">
                <div className="mt-2 flex flex-col gap-3 sm:mt-4">
                  {Abilities.map((skill) => (
                    <SkillItem key={skill} text={skill} />
                  ))}
                </div>
              </CardBlock>
              <CardBlock title="Alur kerja">
                <p className="text-justify indent-4 text-sm/tight sm:indent-8 sm:text-lg/tight">
                  Saya mengutamakan alur kerja yang bersih dan mudah diikuti.
                  Bagi saya, kode yang jelas lebih bernilai dibanding sekadar
                  rumit.
                </p>
              </CardBlock>
            </div>
            <div className="flex basis-6/10 flex-col gap-6">
              <div className="flex flex-col gap-5 sm:flex-row">
                <div className="basis-1/2">
                  <CardBlock title="Proyek">
                    <p className="text-justify indent-4 text-sm/tight sm:indent-8 sm:text-lg/tight">
                      Saya telah membuat berbagai aplikasi kecil hingga layanan
                      backend yang lengkap untuk proyek pribadi.
                    </p>
                  </CardBlock>
                </div>
                <div className="basis-1/2">
                  <CardBlock title="Tujuan">
                    <p className="text-justify indent-4 text-sm/tight sm:indent-8 sm:text-lg/tight">
                      Setiap proyek menjadi ajang belajar untuk memperdalam
                      pemahaman saya tentang arsitektur, performa, dan
                      penggunaan teknologi yang tepat.
                    </p>
                  </CardBlock>
                </div>
              </div>
              <motion.div
                variants={AnimateFromBottom}
                initial="init"
                whileInView="animate"
                transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
                viewport={{ amount: 0.7 }}
                exit="exit"
                className="relative flex h-fit flex-col rounded-xl border-2 border-black px-5 pt-6 pb-5.5 sm:px-10 sm:pt-10 sm:pb-12"
              >
                <span className="absolute -top-7 left-2 h-fit text-8xl text-black/55 select-none sm:-top-10 sm:left-3 sm:text-9xl">
                  &#10077;
                </span>
                <h2 className="text-2xl font-bold sm:text-4xl">
                  Filosofi Coding
                </h2>
                <p className="mt-5 text-justify indent-5 text-lg/tight italic sm:indent-10 sm:text-2xl/tight">
                  {Filosofi}
                </p>
                <span className="absolute right-3 -bottom-14 text-8xl text-black/55 select-none sm:-bottom-20 sm:text-9xl">
                  &#10078;
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
