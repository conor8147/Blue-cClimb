import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/use-theme-color';
import { shapes, typography } from '@/theme';

import {
  inMemoryRouteDetailsRepository,
  type RouteDetailsRepository,
} from '../data/route-details-repository';
import { useRouteDetail } from '../hooks/use-route-detail';
import type { RouteDetail } from '../types';

export type RouteDetailScreenProps = {
  routeId: string;
  repository?: RouteDetailsRepository;
};

export type RouteDetailViewProps = {
  route: RouteDetail;
};

export function RouteDetailScreen({
  routeId,
  repository = inMemoryRouteDetailsRepository,
}: RouteDetailScreenProps) {
  const state = useRouteDetail(routeId, repository);

  if (state.status === 'loading') {
    return <CenteredState label="Loading route..." />;
  }

  if (state.status === 'not-found') {
    return <CenteredState label="Route not found." />;
  }

  if (state.status === 'error') {
    return <CenteredState label={state.error.message} />;
  }

  return <RouteDetailView route={state.route} />;
}

export function RouteDetailView({ route }: RouteDetailViewProps) {
  const colors = useThemeColors();

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={[styles.area, { color: colors.onSurfaceMuted }]}>
          {route.area} / {route.crag}
        </Text>
        <View style={styles.titleRow}>
          <Text style={[styles.title, { color: colors.onSurface }]}>{route.name}</Text>
          <View style={[styles.gradeBadge, { backgroundColor: colors.surface }]}>
            <Text style={[styles.grade, { color: colors.routeGradeText }]}>{route.grade}</Text>
          </View>
        </View>
        <Text style={[styles.description, { color: colors.onSurface }]}>{route.description}</Text>
      </View>

      <View style={styles.statsGrid}>
        <RouteStat label="Style" value={formatList(route.disciplines)} />
        <RouteStat label="Length" value={formatMetres(route.lengthMetres)} />
        <RouteStat label="Aspect" value={route.aspect ?? 'Unknown'} />
        <RouteStat label="Stars" value={formatStars(route.stars)} />
      </View>

      <RouteSection title="Protection">
        <Text style={[styles.body, { color: colors.onSurface }]}>
          {formatProtectionSummary(route)}
        </Text>
        <ProtectionNotes notes={route.protection.notes} />
      </RouteSection>

      <RouteSection title="Approach">
        <Text style={[styles.body, { color: colors.onSurface }]}>
          {route.approach.walkInMinutes ? `${route.approach.walkInMinutes} min. ` : ''}
          {route.approach.description}
        </Text>
      </RouteSection>

      {route.descent ? (
        <RouteSection title="Descent">
          <Text style={[styles.body, { color: colors.onSurface }]}>{route.descent}</Text>
        </RouteSection>
      ) : null}

      <RouteTags tags={route.tags ?? []} />
    </ScrollView>
  );
}

function RouteSection({ children, title }: { children: ReactNode; title: string }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.section, { borderColor: colors.border }]}>
      <Text style={[styles.sectionTitle, { color: colors.onSurface }]}>{title}</Text>
      {children}
    </View>
  );
}

function RouteStat({ label, value }: { label: string; value: string }) {
  const colors = useThemeColors();

  return (
    <View style={[styles.stat, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.statLabel, { color: colors.onSurface }]}>{label}</Text>
      <Text style={[styles.statValue, { color: colors.onSurface }]} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

function ProtectionNotes({ notes }: { notes?: string }) {
  const colors = useThemeColors();

  if (!notes) {
    return null;
  }

  return (
    <View
      style={[
        styles.noteTile,
        { backgroundColor: colors.surfaceVariant, borderColor: colors.border },
      ]}>
      <Text style={[styles.noteTitle, { color: colors.onSurface }]}>Notes</Text>
      <Text style={[styles.body, { color: colors.onSurface }]}>{notes}</Text>
    </View>
  );
}

function RouteTags({ tags }: { tags: string[] }) {
  const colors = useThemeColors();

  if (tags.length === 0) {
    return null;
  }

  return (
    <RouteSection title="Tags">
      <View style={styles.chipRow}>
        {tags.map((tag) => (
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
    </RouteSection>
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

function formatList(values: string[]) {
  return values.map((value) => value[0].toUpperCase() + value.slice(1)).join(', ');
}

function formatMetres(value?: number) {
  return value ? `${value} m` : 'Unknown';
}

function formatStars(value?: number) {
  return value ? `${value}/3` : 'Unrated';
}

function formatProtectionSummary(route: RouteDetail) {
  const details = [
    route.protection.bolts ? `${route.protection.bolts} bolts` : null,
    route.protection.anchors,
    route.protection.gear,
  ].filter(Boolean);

  return details.join('. ') || 'No protection details yet.';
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
  titleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  title: {
    ...typography.routeTitle,
    flex: 1,
  },
  gradeBadge: {
    alignItems: 'center',
    borderRadius: shapes.radius.medium,
    justifyContent: 'center',
    minHeight: 48,
    minWidth: 56,
    paddingHorizontal: 12,
  },
  grade: {
    ...typography.routeGrade,
  },
  description: {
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
    width: '48%',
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
    gap: 6,
    padding: 12,
  },
  noteTitle: {
    ...typography.caption,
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
