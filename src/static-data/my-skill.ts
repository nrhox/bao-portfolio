export type tTool = {
  color: string;
  code_name: string;
  label: string;
  difficulty: string;
};

export const ToolLists: tTool[] = [
  { color: "#50C9FF", code_name: "go", label: "Go", difficulty: "4,20" },
  {
    color: "#4D8CFF",
    code_name: "typescript",
    label: "TypeScript",
    difficulty: "6,80",
  },
  {
    color: "#FFE000",
    code_name: "java_script",
    label: "JavaScript",
    difficulty: "5,90",
  },
  { color: "#FF6F34", code_name: "html5", label: "HTML5", difficulty: "3,10" },
  { color: "#4A80FF", code_name: "css", label: "CSS", difficulty: "4,70" },
  {
    color: "#2ADBF4",
    code_name: "tailwind_css",
    label: "Tailwind CSS",
    difficulty: "3,50",
  },
  {
    color: "#9B53FF",
    code_name: "bootstrap",
    label: "Bootstrap",
    difficulty: "2,80",
  },
  { color: "#6FD6FF", code_name: "react", label: "React", difficulty: "6,40" },
  {
    color: "#55EE92",
    code_name: "vue_js",
    label: "Vue.js",
    difficulty: "5,10",
  },
  {
    color: "#000000",
    code_name: "next_js",
    label: "Next.js",
    difficulty: "7,20",
  },
  {
    color: "#26F29A",
    code_name: "nuxt_js",
    label: "Nuxt.js",
    difficulty: "6,50",
  },
  { color: "#C58AFF", code_name: "vite", label: "Vite", difficulty: "3,90" },
  {
    color: "#FF82B8",
    code_name: "styled_components",
    label: "styled-components",
    difficulty: "4,60",
  },
  { color: "#FFB24D", code_name: "d3_js", label: "D3.js", difficulty: "8,30" },
  {
    color: "#9BE53D",
    code_name: "node_js",
    label: "Node.js",
    difficulty: "5,70",
  },
  {
    color: "#7DD932",
    code_name: "express",
    label: "Express",
    difficulty: "5,20",
  },
  {
    color: "#FF4C6A",
    code_name: "nestjs",
    label: "NestJS",
    difficulty: "6,90",
  },
  { color: "#6FA8FF", code_name: "php", label: "PHP", difficulty: "4,00" },
  {
    color: "#FF5C5C",
    code_name: "codeigniter",
    label: "CodeIgniter",
    difficulty: "3,70",
  },
  { color: "#269BFF", code_name: "mysql", label: "MySQL", difficulty: "6,10" },
  {
    color: "#A6A6A6",
    code_name: "sqlite",
    label: "SQLite",
    difficulty: "3,20",
  },
  {
    color: "#63DD4C",
    code_name: "mongodb",
    label: "MongoDB",
    difficulty: "5,80",
  },
  {
    color: "#000000",
    code_name: "vercel",
    label: "Vercel",
    difficulty: "4,20",
  },
  {
    color: "#7A3BC9",
    code_name: "heroku",
    label: "Heroku",
    difficulty: "5,10",
  },
  {
    color: "#A259FF",
    code_name: "figma",
    label: "Figma",
    difficulty: "3,80",
  },
  {
    color: "#31A8FF",
    code_name: "adobe_photoshop",
    label: "Adobe Photoshop",
    difficulty: "5,70",
  },
  {
    color: "#FF9A00",
    code_name: "adobe_illustrator",
    label: "Adobe Illustrator",
    difficulty: "6,30",
  },
  {
    color: "#9999FF",
    code_name: "adobe_premiere_pro",
    label: "Adobe Premiere Pro",
    difficulty: "4,90",
  },
  {
    color: "#00C4CC",
    code_name: "canva",
    label: "Canva",
    difficulty: "1,80",
  },
];

export function FindTech(code_name: string): tTool | null {
  return ToolLists.find((v) => v.code_name === code_name) ?? null;
}

export const OtherSkills = [
  "Video Editing",
  "Fotografer",
  "Ilustrator",
  "Modelling",
];

export const Abilities = [
  "Memilih teknologi sesuai kebutuhan",
  "Rapi, terstruktur, dan mudah dipelihara",
  "Cukup terbiasa dengan UI/UX",
];
