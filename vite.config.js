import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { projects } from "./src/data/portfolio/projects.js";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

const caseStudyInputs = Object.fromEntries(
  projects.map((project) => [
    `case-study-${project.slug}`,
    join(projectRoot, "case-studies", project.slug, "index.html"),
  ]),
);

export default defineConfig({
  appType: "mpa",

  plugins: [react(), tailwindcss()],

  build: {
    rollupOptions: {
      input: {
        home: join(projectRoot, "index.html"),
        webDesignHuronCounty: join(
          projectRoot,
          "web-design-huron-county",
          "index.html",
        ),
        privacy: join(projectRoot, "privacy", "index.html"),
        ...caseStudyInputs,
      },
    },
  },
});
