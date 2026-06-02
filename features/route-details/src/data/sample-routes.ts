import type { RouteDetail } from '../types';

export const sampleBlueMountainsRoute: RouteDetail = {
  id: 'sample-blue-mountains-route',
  name: 'Sample Arete',
  area: 'Blue Mountains',
  crag: 'Example Wall',
  grade: '18',
  gradeSystem: 'ewbank',
  disciplines: ['sport'],
  stars: 2,
  lengthMetres: 28,
  aspect: 'East facing',
  description:
    'A compact sample route used to shape the route details experience before real guidebook data is connected.',
  protection: {
    bolts: 8,
    anchors: 'Lower-off rings',
    notes: 'Sample protection only. Replace with verified guidebook data before publishing.',
  },
  approach: {
    walkInMinutes: 12,
    description:
      'Follow the main cliff-top track to the signed descent gully, then contour left at the base.',
  },
  descent: 'Lower off from the anchor.',
  location: {
    accessNotes: 'Placeholder access notes for layout and interaction design.',
  },
  tags: ['single pitch', 'face climbing', 'morning shade'],
};

export const sampleRoutes: RouteDetail[] = [sampleBlueMountainsRoute];
