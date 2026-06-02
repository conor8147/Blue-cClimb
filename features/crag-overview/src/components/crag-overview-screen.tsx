import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/use-theme-color';
import { shapes, typography } from '@/theme';

import {
  inMemoryCragOverviewRepository,
  type CragOverviewRepository,
} from '../data/crag-overview-repository';
import { useCragOverview } from '../hooks/use-crag-overview';
import type { CragOverview, CragRouteSummary } from '../types';

export type CragOverviewScreenProps = {
  cragId: string;
  repository?: CragOverviewRepository;
};

export type CragOverviewViewProps = {
  crag: CragOverview;
};

export function CragOverviewScreen({
  cragId,
  repository = inMemoryCragOverviewRepository,
}: CragOverviewScreenProps) {
  const state = useCragOverview(cragId, repository);

  if (state.status === 'loading') {
    return <CenteredState label="Loading crag..." />;
  }

  if (state.status === 'not-found') {
    return <CenteredState label="Crag not found." />;
  }

  if (state.status === 'error') {
    return <CenteredState label={state.error.message} />;
  }

  return <CragOverviewView crag={state.crag} />;
}

export function CragOverviewView({ crag }: CragOverviewViewProps) {
  const colors = useThemeColors();

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={[styles.area, { color: colors.onSurfaceMuted }]}>{crag.areaName}</Text>
        <Text style={[styles.title, { color: colors.onSurface }]}>{crag.name}</Text>
        <Text style={[styles.summary, { color: colors.onSurface }]}>{crag.summary}</Text>
      </View>

      <View style={styles.statsGrid}>
        <CragStat label="Routes" value={String(crag.routeCount)} />
        <CragStat label="Grades" value={crag.gradeRange} />
        <CragStat label="Aspect" value={crag.aspect ?? 'Unknown'} />
      </View>

      <CragSection title="Approach">
        <Text style={[styles.body, { color: colors.onSurface }]}>{crag.approach}</Text>
      </CragSection>

      {crag.accessNotes ? (
        <CragSection title="Access">
          <View
            style={[
              styles.noteTile,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <Text style={[styles.body, { color: colors.onSurface }]}>{crag.accessNotes}</Text>
          </View>
        </CragSection>
      ) : null}

      <CragSection title="Routes">
        <View style={styles.routeList}>
          {crag.routes.map((route) => (
            <RouteSummaryCard key={route.id} route={route} />
          ))}
        </View>
      </CragSection>
    </ScrollView>
  );
}

function CragSection({ children, title }: { children: ReactNode; title: string }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.section, { borderColor: colors.border }]}>
      <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>{title}</Text>
      {children}
    </View>
  );
}

function CragStat({ label, value }: { label: string; value: string }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.stat, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.statLabel, { color: colors.onSurface }]}>{label}</Text>
      <Text style={[styles.statValue, { color: colors.onSurface }]}>{value}</Text>
    </View>
  );
}

function RouteSummaryCard({ route }: { route: CragRouteSummary }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.routeCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.routeHeader}>
        <View style={styles.routeTitleGroup}>
          <Text style={[styles.routeName, { color: colors.onSurface }]}>{route.name}</Text>
          <Text style={[styles.routeMeta, { color: colors.onSurfaceMuted }]}>
            {[formatMetres(route.lengthMetres), formatStars(route.stars)].join(' / ')}
          </Text>
        </View>
        <View style={[styles.gradeBadge, { backgroundColor: colors.surfaceVariant }]}>
          <Text style={[styles.grade, { color: colors.routeGradeText }]}>{route.grade}</Text>
        </View>
      </View>

      {route.tags && route.tags.length > 0 ? (
        <View style={styles.chipRow}>
          {route.tags.map((tag) => (
            <View
              key={tag}
              style={[
                styles.chip,
                { backgroundColor: colors.surfaceVariant, borderColor: colors.border },
              ]}>
              <Text style={[styles.chipText, { color: colors.onSurface }]}>{tag}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function CenteredState({ label }: { label: string }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.centered, { backgroundColor: colors.background }]}>
      <Text style={[styles.body, { color: colors.onSurface }]}>{label}</Text>
    </View>
  );
}

function formatMetres(value?: number) {
  return value ? `${value} m` : 'Unknown length';
}

function formatStars(value?: number) {
  return value ? `${value}/3 stars` : 'Unrated';
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    gap: 20,
    padding: 20,
    paddingBottom: 36,
    paddingTop: 36,
  },
  hero: {
    gap: 12,
  },
  area: {
    ...typography.caption,
    textTransform: 'uppercase',
  },
  title: {
    ...typography.routeTitle,
  },
  summary: {
    ...typography.body,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  stat: {
    borderRadius: shapes.radius.medium,
    borderWidth: StyleSheet.hairlineWidth,
    minHeight: 76,
    padding: 12,
    width: '31%',
  },
  statLabel: {
    ...typography.caption,
    marginBottom: 6,
  },
  statValue: {
    ...typography.bodyStrong,
  },
  section: {
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 10,
    paddingTop: 18,
  },
  sectionTitle: {
    ...typography.subtitle,
  },
  body: {
    ...typography.body,
  },
  noteTile: {
    borderRadius: shapes.radius.medium,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
  },
  routeList: {
    gap: 10,
  },
  routeCard: {
    borderRadius: shapes.radius.medium,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 12,
    padding: 12,
  },
  routeHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  routeTitleGroup: {
    flex: 1,
    gap: 4,
  },
  routeName: {
    ...typography.subtitle,
  },
  routeMeta: {
    ...typography.meta,
  },
  gradeBadge: {
    alignItems: 'center',
    borderRadius: shapes.radius.medium,
    justifyContent: 'center',
    minHeight: 44,
    minWidth: 52,
    paddingHorizontal: 10,
  },
  grade: {
    ...typography.routeGrade,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderRadius: shapes.radius.full,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  chipText: {
    ...typography.meta,
    fontWeight: '700',
  },
  centered: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
});
