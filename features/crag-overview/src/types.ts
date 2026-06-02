export type CragRouteSummary = {
  id: string;
  name: string;
  grade: string;
  lengthMetres?: number;
  stars?: 0 | 1 | 2 | 3;
  tags?: string[];
};

export type CragOverview = {
  id: string;
  name: string;
  areaName: string;
  summary: string;
  approach: string;
  accessNotes?: string;
  aspect?: string;
  gradeRange: string;
  routeCount: number;
  routes: CragRouteSummary[];
};
