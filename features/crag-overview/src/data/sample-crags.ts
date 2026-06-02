import type { CragOverview } from '../types';

export const sampleCragOverview: CragOverview = {
  id: 'example-wall',
  name: 'Example Wall',
  areaName: 'Blue Mountains',
  summary:
    'A compact sample crag for shaping the overview experience before the real guidebook data lands.',
  approach:
    'Follow the main cliff-top track to the signed descent gully, then contour left at the base.',
  accessNotes: 'Placeholder access notes for layout and interaction design.',
  aspect: 'East facing',
  gradeRange: '14-24',
  routeCount: 3,
  routes: [
    {
      id: 'sample-blue-mountains-route',
      name: 'Sample Arete',
      grade: '18',
      lengthMetres: 28,
      stars: 2,
      tags: ['single pitch', 'face climbing'],
    },
    {
      id: 'morning-edges',
      name: 'Morning Edges',
      grade: '16',
      lengthMetres: 22,
      stars: 1,
      tags: ['warm up', 'morning sun'],
    },
    {
      id: 'ironbark-line',
      name: 'Ironbark Line',
      grade: '21',
      lengthMetres: 30,
      stars: 3,
      tags: ['steep', 'technical'],
    },
  ],
};

export const sampleCragOverviews: CragOverview[] = [sampleCragOverview];
