import { motion } from "motion/react";
import { useEffect } from "react";
import BaoLogo from "../assets/LogoBAO.png";
import { GetQuotes } from "../static-data/quotes";

export default function MainLoading({
  setLoading,
}: {
  setLoading: (v: boolean) => void;
}) {
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, [setLoading]);
  return (
    <div className="fixed top-0 left-0 z-50 flex h-screen w-full items-center justify-center bg-white">
      <div className="flex w-full flex-col items-center justify-center px-5">
        <motion.img
          layoutId="bao-main-logo"
          src={BaoLogo}
          draggable={false}
          alt="bao logo"
          className="max-w-32 select-none sm:max-w-44"
        />

        <div className="flex w-full flex-col items-center">
          <div className="mt-20 w-full max-w-96">
            <div className="h-2 w-full overflow-hidden rounded bg-gray-300">
              <div className="animate- h-full animate-[animateProgress_2s_linear] bg-blue-500"></div>
            </div>
            <div className="mt-1 mb-20 font-mono text-lg italic">
              {GetQuotes()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
