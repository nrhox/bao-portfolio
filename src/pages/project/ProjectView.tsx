import { Link } from "react-router";
import CardProject from "../../components/CardProject";
import { MyProjects } from "../../static-data/project";

export default function ProjectView() {
  return (
    <div className="container min-h-screen pt-5 pb-10">
      <h1 className="mb-8 text-3xl font-semibold">Proyek Saya</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {MyProjects.map((project) => (
          <Link to={"/project/" + project.id} key={project.id}>
            <CardProject data={project} />
          </Link>
        ))}
      </div>
    </div>
  );
}
