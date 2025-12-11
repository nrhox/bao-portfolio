import type { ReactNode } from "react";

type tProps = {
  icon: ReactNode;
  label: string;
  value: string;
  link?: boolean;
};
export function CardInfo({ icon, label, value, link }: tProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-white p-3 shadow-[4px_4px_#000000]">
      {icon}

      <div>
        <h3 className="text-xs tracking-wide text-black uppercase">{label}</h3>
        <p
          className={`font-medium ${link ? "text-blue-500" : "text-black uppercase"}`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
