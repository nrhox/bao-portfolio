import { AnimatePresence } from "motion/react";
import { useState, type ReactNode } from "react";
import Footer from "./Footer";
import MainLoading from "./MainLoading";
import Navbar from "./Navbar";

export default function Layout({ children }: { children: ReactNode }) {
  const [isLoading, setLoading] = useState(true);

  return (
    <div>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <div>
            <MainLoading setLoading={setLoading} />
          </div>
        ) : (
          <>
            <Navbar />
            <main className="w-full bg-white">{children}</main>
            <Footer />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
