export type RouteDiscipline = 'sport' | 'trad' | 'mixed' | 'boulder';

export type RouteGradeSystem = 'ewbank';

export type RoutePitch = {
  id: string;
  grade?: string;
  lengthMetres?: number;
  description: string;
  bolts?: number;
  gear?: string;
  belay?: string;
};

export type RouteProtection = {
  bolts?: number;
  anchors?: string;
  gear?: string;
  notes?: string;
};

export type RouteApproach = {
  walkInMinutes?: number;
  description: string;
};

export type RouteLocation = {
  latitude?: number;
  longitude?: number;
  accessNotes?: string;
};

export type RouteDetail = {
  id: string;
  name: string;
  area: string;
  crag: string;
  grade: string;
  gradeSystem: RouteGradeSystem;
  disciplines: RouteDiscipline[];
  description: string;
  protection: RouteProtection;
  approach: RouteApproach;
  lengthMetres?: number;
  stars?: 0 | 1 | 2 | 3;
  firstAscent?: string;
  aspect?: string;
  descent?: string;
  location?: RouteLocation;
  tags?: string[];
};
