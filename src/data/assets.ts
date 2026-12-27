import type { Project } from './types';

export const slideUrl = (project: Project, page: number) =>
  `/project_slides/${encodeURIComponent(project.assetKey)}/page_${page}.webp`;

export const pdfUrl = (project: Project) =>
  `/${encodeURIComponent('Slaytlar ve açıklamalar')}/${encodeURIComponent(project.assetKey)}.pdf`;
