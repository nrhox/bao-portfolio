import type { tTool } from "../static-data/my-skill";

type tProps = {
  skill: tTool;
  subTitle?: string;
};

export default function CardSoftSkill({ skill, subTitle }: tProps) {
  return (
    <div
      style={{ background: skill.color }}
      className="flex flex-none flex-col justify-between rounded-2xl border-2 border-black px-5 py-4 shadow-[5px_5px_#000000] sm:min-h-44"
    >
      <h3
        className={`text-xl font-bold uppercase ${skill.color === "#000000" ? "text-white" : "text-black"}`}
      >
        {skill.label}
      </h3>
      <div className="mt-5 flex items-center justify-between sm:mt-0">
        <div className="mr-5 flex gap-1.5">
          <div
            className={`size-5 rounded-full border-2 bg-transparent ${skill.color === "#000000" ? "border-white" : "border-black"}`}
          ></div>
          <div
            className={`size-5 rounded-full border-2 bg-transparent ${skill.color === "#000000" ? "border-white" : "border-black"}`}
          ></div>
          <div
            className={`size-5 rounded-full border-2 bg-transparent ${skill.color === "#000000" ? "border-white" : "border-black"}`}
          ></div>
        </div>
        {subTitle && (
          <p
            className={`text-end text-5xl font-semibold tabular-nums ${skill.color === "#000000" ? "text-white" : "text-black"}`}
          >
            {subTitle}
          </p>
        )}
      </div>
    </div>
  );
}
