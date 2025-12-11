import BadgePrimary from "../../components/Badge";
import CardSoftSkill from "../../components/CardSoftSkill";
import { OtherSkills, ToolLists } from "../../static-data/my-skill";

export default function WorkflowSection() {
  return (
    <section className="bg-yellow-300 pt-10 pb-20">
      <div className="container pt-10 pb-10">
        <div className="flex w-full flex-col md:flex-row md:justify-between">
          <div className="mb-8 basis-3/12 md:mb-0">
            <h2 className="w-fit border-b-3 border-b-black pr-4 pb-1 text-3xl font-semibold">
              Bidang Lain
            </h2>
            <div className="mt-5 flex flex-row flex-wrap gap-2 md:flex-col">
              {OtherSkills.map((skill, i) => (
                <BadgePrimary key={i}>{skill}</BadgePrimary>
              ))}
            </div>
          </div>
          <div className="grid w-full max-w-4xl basis-9/12 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {ToolLists.slice(0, 6).map((skill, i) => (
              <CardSoftSkill
                skill={skill}
                key={i}
                subTitle={skill.difficulty}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
