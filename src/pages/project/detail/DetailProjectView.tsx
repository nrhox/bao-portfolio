import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { CardInfo } from "../../../components/CardInfo";
import CardSoftSkill from "../../../components/CardSoftSkill";
import CalenderIcon from "../../../components/icons/CalenderIcon";
import NotFoundComponent from "../../../components/NotFoundComponent";
import { FormatDate } from "../../../helpers/date";
import { FindTech } from "../../../static-data/my-skill";
import { MyProjects } from "../../../static-data/project";

export default function DetailProjectView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const data = MyProjects.find((v) => v.id === id);

  if (!data) {
    return <NotFoundComponent />;
  }

  return (
    <div>
      <div className="sm:container">
        <div className="flex flex-col border-b-2 border-b-black pt-2 pb-3 md:mb-5">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            Kembali
          </button>
        </div>
        {data.thumbnail && (
          <div className="flex aspect-16/7 w-full items-center justify-center overflow-hidden bg-white">
            <motion.img
              src={data.thumbnail}
              alt={data.title}
              className="w-full object-cover object-center"
              layoutId={"thumbnail-project-" + data.id}
            />
          </div>
        )}
      </div>
      <div className="container mt-4">
        <div className="flex flex-col gap-5 pb-20">
          <div className="md:px-8">
            <h1 className="text-3xl font-semibold text-black md:text-4xl">
              {data.title}
            </h1>
            {data.summary && (
              <p className="mt-1 text-base text-black md:text-lg">
                {data.summary}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 md:px-8">
            <CardInfo
              icon={<CalenderIcon className="size-7 text-black" />}
              label="Dibuat"
              value={FormatDate(data.created_at, "normal", false)}
            />
            <CardInfo
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-7 text-black"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.867 19.125h.008v.008h-.008v-.008Z"
                  />
                </svg>
              }
              label="Status"
              value={data.status}
            />

            {data.url && (
              <a
                href={data.url}
                rel="noopener noreferrer"
                target="_blank"
                draggable={false}
              >
                <CardInfo
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="size-7 text-black"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
                      />
                    </svg>
                  }
                  label="Tautan"
                  link={true}
                  value={
                    data.url.length > 20
                      ? data.url.slice(0, 20) + "..."
                      : data.url
                  }
                />
              </a>
            )}
          </div>

          <div className="md:px-8">
            <div className="rounded-xl border bg-white px-5 pt-4 pb-5 shadow-[4px_4px_#000000]">
              <h2 className="mb-2 text-xl font-bold text-black md:text-2xl">
                Project Overview
              </h2>
              <p className="text-base leading-relaxed text-black">
                {data.description}
              </p>
            </div>
          </div>

          <div className="md:px-8">
            <h3 className="mb-5 text-2xl font-bold text-black">
              Technologies Used
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {data.tech
                .map(FindTech)
                .filter(Boolean)
                .map((skill, i) => (
                  <CardSoftSkill key={i} skill={skill!} />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
