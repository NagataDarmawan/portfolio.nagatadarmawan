import type { ProjectItem } from "@/data/projects";

export const projects = {
  eyebrow: "Selected Projects",
  titleStart: "Things I have",
  titleHighlight: "built so far.",
  clickHint: "Click the center card to view full details.",
  viewAllLabel: "View More Projects",
  pageEyebrow: "Project Archive",
  pageTitleStart: "All projects I",
  pageTitleHighlight: "have built.",
  pageSubtitle:
    "A complete collection of software, data & AI, and information system projects I have developed.",
  backHome: "Back to Home",
  filterAll: "All",
  emptyText: "No projects found in this category.",
  categories: {
    software: "Software",
    data: "Data & AI",
    system: "System",
  } as Record<ProjectItem["category"], string>,
  demoLabel: "Live Demo",
  repoLabel: "Source Code",
  closeAria: "Close project details",
  prevAria: "Previous project",
  nextAria: "Next project",
  techLabel: "Technologies",
};