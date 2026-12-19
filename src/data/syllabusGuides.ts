export interface GuideItem {
  label: string;
  file: string;
  ready: boolean;
}

export interface SubjectGuides {
  code: string;
  title: string;
  items: GuideItem[];
}

export const SYLLABUS_GUIDES: SubjectGuides[] = [
  {
    code: "3BCA1",
    title: "Web Designing",
    items: [
      { label: "Cheat Sheet", file: "/guides/web-cheat-sheet.pdf", ready: true },
      { label: "Differences & Code Snippets", file: "/guides/web-differences-snippets.pdf", ready: true },
      { label: "Unit I", file: "/guides/web-unit-1.pdf", ready: true },
      { label: "Unit II", file: "/guides/web-unit-2.pdf", ready: true },
      { label: "Unit III", file: "/guides/web-unit-3.pdf", ready: true },
      { label: "Unit IV", file: "/guides/web-unit-4.pdf", ready: true },
      { label: "Unit V", file: "/guides/web-unit-5.pdf", ready: true },
      { label: "Important Q&A", file: "/guides/web-important-qa.pdf", ready: true },
    ],
  },
  {
    code: "3BCA2",
    title: "Operating Systems",
    items: [
      { label: "Cheat Sheet", file: "/guides/os-cheat-sheet.pdf", ready: true },
      { label: "Unit I", file: "/guides/os-unit-1.pdf", ready: true },
      { label: "Unit II", file: "/guides/os-unit-2.pdf", ready: true },
      { label: "Unit III", file: "/guides/os-unit-3.pdf", ready: true },
      { label: "Unit IV", file: "/guides/os-unit-4.pdf", ready: true },
      { label: "Unit V", file: "/guides/os-unit-5.pdf", ready: true },
      { label: "Important Q&A", file: "/guides/os-important-qa.pdf", ready: true },
    ],
  },
  {
    code: "3BCA3(A)",
    title: "Linux Server Administration",
    items: [
      { label: "Cheat Sheet", file: "/guides/linux-admin-cheat-sheet.pdf", ready: true },
      { label: "Unit I", file: "/guides/linux-admin-unit-1.pdf", ready: true },
      { label: "Unit II", file: "/guides/linux-admin-unit-2.pdf", ready: true },
      { label: "Unit III", file: "/guides/linux-admin-unit-3.pdf", ready: true },
      { label: "Unit IV", file: "/guides/linux-admin-unit-4.pdf", ready: true },
      { label: "Unit V", file: "/guides/linux-admin-unit-5.pdf", ready: true },
      { label: "Important Q&A", file: "/guides/linux-admin-important-qa.pdf", ready: true },
    ],
  },
  {
    code: "3BCA4",
    title: "RDBMS using MySQL",
    items: [
      { label: "Cheat Sheet", file: "/guides/mysql-cheat-sheet.pdf", ready: true },
      { label: "Unit I", file: "/guides/mysql-unit-1.pdf", ready: true },
      { label: "Unit II", file: "/guides/mysql-unit-2.pdf", ready: true },
      { label: "Unit III", file: "/guides/mysql-unit-3.pdf", ready: true },
      { label: "Unit IV", file: "/guides/mysql-unit-4.pdf", ready: true },
      { label: "Unit V", file: "/guides/mysql-unit-5.pdf", ready: true },
      { label: "Important Q&A", file: "/guides/mysql-important-qa.pdf", ready: true },
    ],
  },
  {
    code: "3BCA5(A)",
    title: "Linux & Shell Programming",
    items: [
      { label: "Cheat Sheet", file: "/guides/linux-shell-cheat-sheet.pdf", ready: true },
      { label: "Unit I", file: "/guides/linux-shell-unit-1.pdf", ready: true },
      { label: "Unit II", file: "/guides/linux-shell-unit-2.pdf", ready: true },
      { label: "Unit III", file: "/guides/linux-shell-unit-3.pdf", ready: true },
      { label: "Unit IV", file: "/guides/linux-shell-unit-4.pdf", ready: true },
      { label: "Unit V", file: "/guides/linux-shell-unit-5.pdf", ready: true },
      { label: "Important Q&A", file: "/guides/linux-shell-important-qa.pdf", ready: true },
    ],
  },
];