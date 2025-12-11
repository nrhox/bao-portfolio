import ClassButtonVariant from "../../components/ClassButtonVariant";
import ArrowRight from "../../components/icons/ArrowRight";
import { MySummaryDescription } from "../../static-data/about-me";

export default function HeroSection() {
  return (
    <section className="bg-green-300">
      <div className="container mx-auto px-4 pt-10 pb-20 sm:px-8 md:pt-20">
        <div className="flex w-full flex-col items-center justify-between gap-10 md:gap-16 lg:flex-row">
          <div className="w-full lg:max-w-2xl">
            <h1 className="mb-5 text-4xl font-bold text-black md:text-5xl xl:text-7xl">
              <span className="block">Halo👋, Saya Jalu.</span>
              <span className="block">Salam Kenal.</span>
            </h1>
            <p className="mt-3 text-base/snug text-black md:mt-7 md:text-xl/snug">
              {MySummaryDescription}
            </p>
            <div className="mt-7 md:mt-10">
              <button className={ClassButtonVariant("secondary")}>
                Lihat
                <ArrowRight
                  strokeWidth={2}
                  className="ml-1 size-4 transition duration-150 ease-in-out group-hover:translate-x-1.5 md:ml-2 md:size-5"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
