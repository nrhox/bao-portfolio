export type tProject = {
  id: string;
  title: string;
  description: string;
  created_at: string;
  thumbnail?: string;
  status: "MANGKRAK" | "PERAWATAN" | "BERJALAN";
  url?: string;
  summary?: string;
  tech: string[];
};
export const MyProjects: tProject[] = [
  {
    id: "92jmd",
    created_at: "21 Februari 2048",
    status: "MANGKRAK",
    thumbnail:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1244&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Database Design",
    description: "Lorem ipsum dolor sit, ",
    url: "https://122.com/dasdmkas",
    summary: "Interactive geometric design platform",
    tech: ["nodejs", "php"],
  },
  {
    id: "129k",
    created_at: "2008-09-16",
    status: "PERAWATAN",
    title: "Glaze Route",
    thumbnail:
      "https://images.unsplash.com/photo-1655793488799-1ffba5b22cbd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iste nemo asperiores soluta ipsa accusantium quasi quos porro non natus provident.",
    tech: ["react", "go"],
  },
  {
    id: "29mxz0",
    created_at: "2008-05-31",
    status: "PERAWATAN",
    title: "Exam App",
    thumbnail:
      "https://images.unsplash.com/photo-1755614136860-be1c06fa1400?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iste nemo asperiores soluta ipsa accusantium quasi quos porro non natus provident.",
    tech: ["react", "go", "tailwind_css"],
  },
];
export const FeaturedProjects = MyProjects.slice(0, 3);
