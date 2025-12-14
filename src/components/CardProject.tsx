import { motion } from "motion/react";
import { FormatDate } from "../helpers/date";
import type { tProject } from "../static-data/project";

type tProps = {
  data: tProject;
};

export default function CardProject({ data }: tProps) {
  return (
    <div
      key={data.id}
      className="group flex h-full flex-col overflow-hidden rounded-xl border-2 border-black pb-4 transition-all duration-150 ease-in-out hover:-translate-1 hover:shadow-[5px_5px_#000000] active:translate-0 active:shadow-[0px_0px_#000000]"
    >
      {data.thumbnail && (
        <motion.img
          className="aspect-video border-b-2 object-cover object-center"
          src={data.thumbnail}
          alt={data.title}
          layoutId={"thumbnail-project-" + data.id}
        />
      )}
      <div
        className={`flex h-full flex-col justify-between px-4 sm:px-6 ${data.thumbnail ? "pt-2" : "pt-4"}`}
      >
        <div className="text-black">
          <h2 className="line-clamp-4 text-xl font-semibold">{data.title}</h2>
          <p className="mt-2 line-clamp-4 text-base/tight">
            {data.summary ?? data.description}
          </p>
        </div>
        <p className="mt-4 text-black select-none">
          {FormatDate(data.created_at, "short", false)}
        </p>
      </div>
    </div>
  );
}
