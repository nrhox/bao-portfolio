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
    id: "0quJcshLtb",
    created_at: "2025-10-28",
    status: "BERJALAN",
    thumbnail: "https://ik.imagekit.io/bakultahu/bao-linkree.png",
    title: "Web Portfolio - BAO",
    description:
      "Tugas membuat web portofolio seperti linktree dari Brain Academy Online",
    url: "https://nrhox-portfolio-bao.netlify.app/",
    summary: "Web portfolio seperti linkree",
    tech: ["vue_js", "tailwind_css", "typescript"],
  },
  {
    id: "zoXAKig4ab",
    created_at: "2025-08-22",
    status: "PERAWATAN",
    title: "Glaze",
    description:
      "Glaze is a lightweight and fast HTTP router for Go like gin and chi style. It provides minimal overhead, clean API, and zero dependency (except stdlib).",
    url: "https://github.com/nrhox/glaze",
    tech: ["go"],
  },
  {
    id: "GrtMFe45WU",
    created_at: "2025-08-10",
    status: "PERAWATAN",
    title: "Light Gate",
    description:
      "The program starts a simple HTTP server to serve files and handle requests. It allows setting the server port, enabling verbose logging, and choosing a directory to serve files from. The server stops execution when the help flag is provided, showing usage information instead.",
    url: "https://github.com/nrhox/lightgate",
    tech: ["go"],
  },
  {
    id: "TUG18lLryc",
    created_at: "2025-07-13",
    status: "PERAWATAN",
    title: "Simple E-Commerse",
    description: "Website e-commerse sederhana",
    thumbnail: "https://ik.imagekit.io/bakultahu/toko-online.png",
    url: "https://toko-nrhox.netlify.app/",
    tech: ["react", "typescript", "styled_components"],
  },
  {
    id: "2kzJWezJGT",
    created_at: "2024-11-03",
    status: "MANGKRAK",
    title: "Virtual Bank",
    description:
      "Proyek yang digunakan untuk uji coba cara kerja dan implementasi sistem perbankan secara sederhana",
    url: "https://github.com/nrhox/virtual-bank",
    tech: ["go", "typescript", "react", "tailwind_css"],
  },
  {
    id: "wLV6dqm08M",
    created_at: "2024-12-07",
    status: "MANGKRAK",
    title: "Exam App",
    description:
      "Web yang digunakan untuk melalukan ujian secara daring dan meningkatkan keamanan dan meminimalisir kecurangan",
    url: "https://github.com/nrhox/exam-app",
    tech: ["go", "typescript", "react", "tailwind_css"],
  },
  {
    id: "9ps4EH6G8Y",
    created_at: "2022-10-28",
    status: "BERJALAN",
    title: "A 29 VAGTA",
    thumbnail: "https://ik.imagekit.io/bakultahu/a29vagta.png",
    description:
      "Proyek web portfolio dan sebagai gallery untuk tempat penampung gambar atau video",
    url: "https://a29vagta.netlify.app/",
    tech: ["typescript", "react", "tailwind_css", "node_js", "express"],
  },
];
export const FeaturedProjects = MyProjects.slice(0, 3);
