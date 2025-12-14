import { motion } from "motion/react";
import CardContact from "../../components/CardContact";
import { Contacts } from "../../static-data/medsos";
import { AnimateFromBottom, AnimateFromLeft } from "../../utils/animate-motion";

export default function ContactSection() {
  return (
    <section className="bg-blue-300">
      <div className="container mx-auto px-4 pt-5 pb-10 sm:px-8 md:pt-10 md:pb-16">
        <motion.h2
          variants={AnimateFromLeft}
          initial="init"
          whileInView="animate"
          viewport={{ amount: 0.5 }}
          transition={{ type: "spring", duration: 0.6, delay: 0.1 }}
          className="w-fit border-b-3 border-b-black pr-5 pb-1 text-3xl font-semibold md:pb-1.5 md:uppercase"
        >
          Kontak
        </motion.h2>
        <motion.p
          variants={AnimateFromBottom}
          initial="init"
          whileInView="animate"
          viewport={{ amount: 0.5 }}
          transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
          className="mt-4 text-lg md:mt-5 md:text-xl"
        >
          Mau kolaborasi 🤝? Gasskeun ✨, langsung saja hubungin akun media
          sosial saya 🚀
        </motion.p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 md:mt-8 md:gap-12 lg:grid-cols-3 xl:grid-cols-4">
          {Contacts.map((item, i) => (
            <motion.a
              href={item.to}
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              draggable={false}
              variants={AnimateFromLeft}
              initial="init"
              whileInView="animate"
              viewport={{ amount: 0.5 }}
              transition={{
                type: "spring",
                duration: 0.6,
                delay: i * 0.2 + 0.3,
              }}
            >
              <CardContact
                icon={item.icon}
                subTitle={item.subtitle}
                title={item.title}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
