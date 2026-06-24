// ============================================================
//  YOUR PROJECTS LIVE HERE.
//  To add a project later, just copy one { ... } block,
//  paste it into the list, and edit the values.
//  You never need to touch the layout/JSX to do this.
//
//  Each project is an object with four fields:
//    name        -> the project's title              (string)
//    description -> one or two sentences              (string)
//    github      -> link to THIS project's own repo   (string URL)
//    tech        -> the tech tags shown as pills      (array of strings)
//
//  Tip: each `github` should point at that specific project's
//  repository (e.g. .../portfolio), NOT your profile page.
// ============================================================

export const projects = [
  {
    name: "Portfolio Site",
    description:
      "This very website — a hand-built two-column portfolio made with Vite and React, styled in plain CSS.",
    github: "https://github.com/dillonmd/portfolio",
    tech: ["React", "Vite", "CSS"],
  },
  {
    name: "Project Two",
    description:
      "Placeholder card. Replace this text with a real project description when you're ready.",
    github: "https://github.com/dillonmd/your-repo-name", // <- swap for the real repo
    tech: ["JavaScript", "HTML"],
  },
  {
    name: "Project Three",
    description:
      "Another placeholder. Delete it or duplicate a block above to add more of your own work.",
    github: "https://github.com/dillonmd/your-repo-name", // <- swap for the real repo
    tech: ["Node", "API"],
  },
];
