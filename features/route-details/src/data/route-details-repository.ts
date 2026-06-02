import { sampleRoutes } from './sample-routes';
import type { RouteDetail } from '../types';

export type RouteDetailsRepository = {
  getRouteById(routeId: string): Promise<RouteDetail | null>;
};

export const inMemoryRouteDetailsRepository: RouteDetailsRepository = {
  async getRouteById(routeId) {
    return sampleRoutes.find((route) => route.id === routeId) ?? null;
  },
};
