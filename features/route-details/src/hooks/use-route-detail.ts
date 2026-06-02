import { useEffect, useState } from 'react';

import {
  inMemoryRouteDetailsRepository,
  type RouteDetailsRepository,
} from '../data/route-details-repository';
import type { RouteDetail } from '../types';

export type RouteDetailLoadState =
  | { status: 'loading'; route: null; error: null }
  | { status: 'loaded'; route: RouteDetail; error: null }
  | { status: 'not-found'; route: null; error: null }
  | { status: 'error'; route: null; error: Error };

export function useRouteDetail(
  routeId: string,
  repository: RouteDetailsRepository = inMemoryRouteDetailsRepository
): RouteDetailLoadState {
  const [state, setState] = useState<RouteDetailLoadState>({
    status: 'loading',
    route: null,
    error: null,
  });

  useEffect(() => {
    let isCurrent = true;

    setState({ status: 'loading', route: null, error: null });

    repository
      .getRouteById(routeId)
      .then((route) => {
        if (!isCurrent) {
          return;
        }

        setState(
          route
            ? { status: 'loaded', route, error: null }
            : { status: 'not-found', route: null, error: null }
        );
      })
      .catch((error: unknown) => {
        if (!isCurrent) {
          return;
        }

        setState({
          status: 'error',
          route: null,
          error: error instanceof Error ? error : new Error('Unable to load route details.'),
        });
      });

    return () => {
      isCurrent = false;
    };
  }, [repository, routeId]);

  return state;
}
