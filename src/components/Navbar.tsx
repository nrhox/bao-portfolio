import { motion } from "motion/react";
import { useState } from "react";
import { NavLink } from "react-router";
import { AnimateFromTop } from "../utils/animate-motion";

type tMenu = {
  path: string;
  label: string;
};

const menus: tMenu[] = [
  { path: "/", label: "Home" },
  { path: "/project", label: "Project" },
  { path: "/about", label: "About Me" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      variants={AnimateFromTop}
      initial="init"
      animate="animate"
      viewport={{ amount: 0.5 }}
      transition={{ type: "spring", duration: 0.6, delay: 0.4 }}
      className={`${open ? "fixed" : "sticky"} top-0 z-20 w-full border-b-2 border-b-black bg-white py-3 sm:py-0`}
    >
      <div className="container flex w-full justify-between">
        <div className="flex items-center">
          <div className="bg-black px-5 py-2 font-bold text-white">LOGO</div>
        </div>

        <div className="hidden gap-3 py-2.5 sm:flex">
          <ul className="flex gap-3">
            {menus.map((item, i) => (
              <li key={i}>
                <NavLink
                  to={item.path}
                  className="flex items-center rounded-full border border-white px-5 py-1.5 text-lg font-semibold hover:border-black [.active]:bg-black [.active]:text-white"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <button
          className="block border-2 p-1.5 text-black sm:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="z-10 mt-3 h-screen border-t border-black bg-white sm:hidden">
          <div className="flex flex-col gap-8">
            <ul className="flex flex-col text-xl font-semibold">
              {menus.map((item, i) => (
                <li
                  key={i}
                  className="border-b-2 border-black hover:bg-gray-100"
                >
                  <NavLink
                    to={item.path}
                    onClick={() => setOpen(false)}
                    draggable={false}
                    className="block px-6 py-2.5 select-none active:scale-95 [.active]:bg-black [.active]:text-white"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </motion.header>
  );
}
