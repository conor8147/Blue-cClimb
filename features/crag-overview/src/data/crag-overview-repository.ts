import { sampleCragOverviews } from './sample-crags';
import type { CragOverview } from '../types';

export type CragOverviewRepository = {
  getCragOverview(cragId: string): Promise<CragOverview | null>;
};

export const inMemoryCragOverviewRepository: CragOverviewRepository = {
  async getCragOverview(cragId) {
    return sampleCragOverviews.find((crag) => crag.id === cragId) ?? null;
  },
};
