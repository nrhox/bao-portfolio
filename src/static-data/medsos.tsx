import type { ReactNode } from "react";
import InstagramIcon from "../components/icons/InstagramIcon";
import GithubIcon from "../components/icons/GithubIcon";

type tContact = {
  icon: ReactNode;
  title: string;
  subtitle: string;
  to: string;
};

export const Contacts: tContact[] = [
  {
    icon: (
      <InstagramIcon
        strokeWidth={3}
        className="mr-2 size-12 rounded-lg bg-linear-to-tr from-yellow-500 via-orange-600 via-25% to-purple-700 p-0.5 text-white"
      />
    ),
    title: "Instagram",
    subtitle: "@jl.nc18",
    to: "https://instagram.com/jl.nc18",
  },
  {
    icon: <GithubIcon className="size-15" />,
    title: "Github",
    subtitle: "@nrhox",
    to: "https://github.com/nrhox",
  },
];
