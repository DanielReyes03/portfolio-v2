import type { IconType } from "react-icons";
import {
  SiAngular,
  SiAstro,
  SiCisco,
  SiClaudecode,
  SiCss,
  SiCursor,
  SiDocker,
  SiDotnet,
  SiElasticsearch,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiGithubactions,
  SiGitlab,
  SiGrafana,
  SiHtml5,
  SiJenkins,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNuxt,
  SiOllama,
  SiPhp,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSap,
  SiSass,
  SiSelenium,
  SiSupabase,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript,
  SiVuedotjs,
  SiWebpack,
  SiWordpress,
} from "react-icons/si";
import { FaAws, FaChartLine, FaJava } from "react-icons/fa6";
import { IoScanOutline } from "react-icons/io5";
import {
  TbApi,
  TbBrandAdobeXd,
  TbBrandAzure,
  TbBrandCSharp,
  TbBrandOpenai,
  TbDatabase,
  TbMasksTheater,
  TbRobot,
} from "react-icons/tb";
import type { StackFilterKey } from "./translations";

export const STACK_FILTER_ORDER: StackFilterKey[] = [
  "all",
  "frontend",
  "backend",
  "data",
  "design",
  "ai",
  "infra",
  "other",
];

export interface StackEntry {
  id: string;
  categories: StackFilterKey[];
  icon: IconType;
  color: string;
}

export const STACK_ENTRIES: StackEntry[] = [
  { id: "typescript", categories: ["frontend", "backend"], icon: SiTypescript, color: "#3178C6" },
  { id: "nestjs", categories: ["backend"], icon: SiNestjs, color: "#E0234E" },
  { id: "nextjs", categories: ["frontend", "backend"], icon: SiNextdotjs, color: "#111111" },
  { id: "nodejs", categories: ["backend"], icon: SiNodedotjs, color: "#339933" },
  { id: "mysql", categories: ["data"], icon: SiMysql, color: "#4479A1" },
  { id: "docker", categories: ["infra"], icon: SiDocker, color: "#2496ED" },
  { id: "python", categories: ["backend"], icon: SiPython, color: "#3776AB" },
  { id: "angular", categories: ["frontend"], icon: SiAngular, color: "#DD0031" },

  { id: "csharp", categories: ["backend"], icon: TbBrandCSharp, color: "#8B5CF6" },
  { id: "java", categories: ["backend"], icon: FaJava, color: "#007396" },
  { id: "php", categories: ["backend"], icon: SiPhp, color: "#777BB4" },
  { id: "sql", categories: ["data"], icon: TbDatabase, color: "#64748B" },
  { id: "dotnet", categories: ["backend"], icon: SiDotnet, color: "#512BD4" },

  { id: "react", categories: ["frontend"], icon: SiReact, color: "#61DAFB" },
  { id: "vuejs", categories: ["frontend"], icon: SiVuedotjs, color: "#4FC08D" },
  { id: "nuxtjs", categories: ["frontend"], icon: SiNuxt, color: "#00DC82" },
  { id: "html5", categories: ["frontend"], icon: SiHtml5, color: "#E34F26" },
  { id: "css", categories: ["frontend"], icon: SiCss, color: "#1572B6" },
  { id: "scss", categories: ["frontend"], icon: SiSass, color: "#CC6699" },
  { id: "astro", categories: ["frontend"], icon: SiAstro, color: "#FF5D01" },
  { id: "tailwindcss", categories: ["frontend"], icon: SiTailwindcss, color: "#06B6D4" },
  { id: "wordpress", categories: ["frontend"], icon: SiWordpress, color: "#21759B" },
  { id: "redux", categories: ["frontend"], icon: SiRedux, color: "#764ABC" },
  { id: "webpack", categories: ["frontend"], icon: SiWebpack, color: "#8DD6F9" },

  { id: "express", categories: ["backend"], icon: SiExpress, color: "#111111" },
  { id: "fastapi", categories: ["backend"], icon: SiFastapi, color: "#009688" },
  { id: "restApi", categories: ["backend"], icon: TbApi, color: "#64748B" },

  { id: "figma", categories: ["design"], icon: SiFigma, color: "#F24E1E" },
  { id: "adobeXd", categories: ["design"], icon: TbBrandAdobeXd, color: "#FF61F6" },

  { id: "claudeCode", categories: ["ai"], icon: SiClaudecode, color: "#D97757" },
  { id: "codex", categories: ["ai"], icon: TbBrandOpenai, color: "#10A37F" },
  { id: "cursor", categories: ["ai"], icon: SiCursor, color: "#111111" },
  { id: "ollama", categories: ["ai"], icon: SiOllama, color: "#000000" },

  { id: "mongodb", categories: ["data"], icon: SiMongodb, color: "#47A248" },
  { id: "redis", categories: ["data"], icon: SiRedis, color: "#DC382D" },
  { id: "mariadb", categories: ["data"], icon: SiMariadb, color: "#003545" },
  { id: "typeorm", categories: ["data", "backend"], icon: SiTypeorm, color: "#FE0902" },
  { id: "supabase", categories: ["data"], icon: SiSupabase, color: "#3ECF8E" },
  { id: "firebase", categories: ["data"], icon: SiFirebase, color: "#FFCA28" },

  { id: "awsS3", categories: ["infra"], icon: FaAws, color: "#FF9900" },
  { id: "azure", categories: ["infra"], icon: TbBrandAzure, color: "#0078D4" },
  { id: "jenkins", categories: ["infra"], icon: SiJenkins, color: "#D24939" },
  { id: "githubActions", categories: ["infra"], icon: SiGithubactions, color: "#2088FF" },
  { id: "gitlab", categories: ["infra"], icon: SiGitlab, color: "#FC6D26" },
  { id: "cisco", categories: ["infra"], icon: SiCisco, color: "#1BA0D7" },
  { id: "grafana", categories: ["infra"], icon: SiGrafana, color: "#F46800" },
  { id: "nginx", categories: ["infra"], icon: SiNginx, color: "#009639" },

  { id: "rpa", categories: ["other"], icon: TbRobot, color: "#64748B" },
  { id: "ocr", categories: ["other"], icon: IoScanOutline, color: "#64748B" },
  { id: "elk", categories: ["other"], icon: SiElasticsearch, color: "#00BFB3" },
  { id: "bi", categories: ["other"], icon: FaChartLine, color: "#64748B" },
  { id: "sap", categories: ["other"], icon: SiSap, color: "#0FAAFF" },
  { id: "playwright", categories: ["other"], icon: TbMasksTheater, color: "#2EAD33" },
  { id: "selenium", categories: ["other"], icon: SiSelenium, color: "#43B02A" },
];
