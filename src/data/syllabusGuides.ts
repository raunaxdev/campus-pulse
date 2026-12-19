export interface GuideItem {
  label: string;
  file: string; // e.g. "/guides/mysql-unit-5.pdf"
  ready: boolean;
}

export interface SubjectGuides {
  code: string;
  title: string;
  items: GuideItem[];
}

export const SYLLABUS_GUIDES: SubjectGuides[] = [
  // Yahan apna existing array paste karo aur ready PDFs ke ready flags true kar do
];