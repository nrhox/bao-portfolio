import type { ReactNode } from "react";

type tBadgeProps = {
  children: ReactNode;
};

export default function BadgePrimary({ children }: tBadgeProps) {
  return (
    <span className="w-fit rounded-full border-2 border-black bg-white px-4 py-1 text-lg font-semibold text-nowrap shadow-[3px_2px_#000000]">
      {children}
    </span>
  );
}
