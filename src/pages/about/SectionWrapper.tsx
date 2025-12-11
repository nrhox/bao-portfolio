import type { ReactNode } from "react";

type tProps = {
  title: string;
  children: ReactNode;
};

export default function SectionWrapper({ children, title }: tProps) {
  return (
    <section className="flex flex-col">
      <h2 className="mb-4 text-2xl font-semibold text-gray-900 md:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
