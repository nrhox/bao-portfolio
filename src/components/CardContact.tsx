import type { ReactNode } from "react";

type tProps = {
  icon: ReactNode;
  title: string;
  subTitle: string;
};
export default function CardContact({ icon, subTitle, title }: tProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border-2 border-black bg-white px-4 py-2.5 shadow-[5px_7px_#000000] hover:bg-green-100 active:translate-2 active:bg-green-200 active:shadow-[0px_0px_#000000]">
      <div className="mr-2 flex items-center justify-center">{icon}</div>
      <div className="w-full">
        <h3 className="text-xl/tight font-semibold text-black">{title}</h3>
        <p className="text-gray-800">{subTitle}</p>
      </div>
    </div>
  );
}
