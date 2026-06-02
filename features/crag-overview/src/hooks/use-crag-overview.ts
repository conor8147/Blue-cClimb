import { useEffect, useState } from 'react';

import {
  inMemoryCragOverviewRepository,
  type CragOverviewRepository,
} from '../data/crag-overview-repository';
import type { CragOverview } from '../types';

export type CragOverviewLoadState =
  | { status: 'loading'; crag: null; error: null }
  | { status: 'loaded'; crag: CragOverview; error: null }
  | { status: 'not-found'; crag: null; error: null }
  | { status: 'error'; crag: null; error: Error };

export function useCragOverview(
  cragId: string,
  repository: CragOverviewRepository = inMemoryCragOverviewRepository
): CragOverviewLoadState {
  const [state, setState] = useState<CragOverviewLoadState>({
    status: 'loading',
    crag: null,
    error: null,
  });

  useEffect(() => {
    let isCurrent = true;

    setState({ status: 'loading', crag: null, error: null });

    repository
      .getCragOverview(cragId)
      .then((crag) => {
        if (!isCurrent) {
          return;
        }

        setState(
          crag
            ? { status: 'loaded', crag, error: null }
            : { status: 'not-found', crag: null, error: null }
        );
      })
      .catch((error: unknown) => {
        if (!isCurrent) {
          return;
        }

        setState({
          status: 'error',
          crag: null,
          error: error instanceof Error ? error : new Error('Unable to load crag overview.'),
        });
      });

    return () => {
      isCurrent = false;
    };
  }, [cragId, repository]);

  return state;
}
