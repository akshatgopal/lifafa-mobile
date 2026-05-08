import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SectionList,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../src/components/ui/Grain';
import { PillButton } from '../../src/components/ui/PillButton';
import { WeddingHeroCard } from '../../src/components/weddings/WeddingHeroCard';
import { WeddingRow } from '../../src/components/weddings/WeddingRow';
import { SectionHeader } from '../../src/components/weddings/SectionHeader';
import { HeroSkeleton, RowSkeleton } from '../../src/components/weddings/Skeleton';
import { EnvelopeMark } from '../../src/components/weddings/EnvelopeMark';
import { useWeddings, type Wedding } from '../../src/hooks/useWeddings';
import { statsFor } from '../../src/lib/mockStats';
import { TOKENS, FONTS } from '../../src/constants/tokens';

const CTA_HEIGHT = 52;
const CTA_GAP = 16;

type HeroPick = {
  wedding: Wedding;
  eyebrow: 'UP NEXT' | 'MOST RECENT' | 'TODAY';
} | null;

interface Sections {
  hero: HeroPick;
  upcoming: Wedding[];
  past: Wedding[];
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

function partition(weddings: Wedding[]): Sections {
  const today = startOfDay(new Date());

  const dated = weddings.filter(w => !!w.event_date);
  const undated = weddings.filter(w => !w.event_date);

  const upcomingDated = dated
    .filter(w => startOfDay(new Date(w.event_date!)) >= today)
    .sort((a, b) => +new Date(a.event_date!) - +new Date(b.event_date!));

  const pastDated = dated
    .filter(w => startOfDay(new Date(w.event_date!)) < today)
    .sort((a, b) => +new Date(b.event_date!) - +new Date(a.event_date!));

  const undatedSorted = [...undated].sort(
    (a, b) => +new Date(b.created_at) - +new Date(a.created_at)
  );

  let hero: HeroPick = null;
  let upcoming = [...upcomingDated, ...undatedSorted];
  let past = pastDated;

  if (upcomingDated.length > 0) {
    const head = upcomingDated[0];
    const days = Math.round(
      (startOfDay(new Date(head.event_date!)) - today) / (24 * 60 * 60 * 1000)
    );
    hero = { wedding: head, eyebrow: days === 0 ? 'TODAY' : 'UP NEXT' };
    upcoming = [...upcomingDated.slice(1), ...undatedSorted];
  } else if (undatedSorted.length > 0) {
    hero = { wedding: undatedSorted[0], eyebrow: 'UP NEXT' };
    upcoming = undatedSorted.slice(1);
  } else if (pastDated.length > 0) {
    hero = { wedding: pastDated[0], eyebrow: 'MOST RECENT' };
    past = pastDated.slice(1);
  }

  return { hero, upcoming, past };
}

export default function WeddingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data, loading, error, refetch } = useWeddings();

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );

  const handleCardPress = (w: Wedding) => {
    router.push({
      pathname: '/wedding/[id]',
      params: {
        id: w.id,
        name: w.event_name ?? 'Untitled wedding',
        date: w.event_date ?? '',
      },
    } as never);
  };

  const goAdd = () => router.push('/(tabs)/new-wedding' as never);

  const { hero, upcoming, past } = useMemo(() => partition(data ?? []), [data]);

  const ctaBottomOffset = Math.max(insets.bottom, 12) + CTA_GAP;
  const listBottomPadding = ctaBottomOffset + CTA_HEIGHT + CTA_GAP * 2;

  const sections = useMemo(() => {
    const out: { title: string; data: Wedding[] }[] = [];
    if (upcoming.length > 0) out.push({ title: 'UPCOMING', data: upcoming });
    if (past.length > 0) out.push({ title: 'PAST', data: past });
    return out;
  }, [upcoming, past]);

  const totalCount = (data ?? []).length;
  const hasAnyData = totalCount > 0;
  const isInitialLoading = loading && !data;

  const renderListHeader = () => (
    <View>
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.headerLeft}>
          <Text style={styles.eyebrow}>LIFAFA</Text>
          <Text style={styles.title}>Your Events</Text>
        </View>

        <View style={styles.headerRight}>
          {hasAnyData ? (
            <View style={styles.countChip}>
              <Text style={styles.countText}>{totalCount}</Text>
            </View>
          ) : null}
          <TouchableOpacity
            style={styles.profileChip}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Profile"
          >
            <Text style={styles.profileGlyph}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      {error && hasAnyData ? (
        <View style={styles.errorStrip}>
          <View style={{ flex: 1 }}>
            <Text style={styles.errorTitle}>Couldn&apos;t refresh</Text>
            <Text style={styles.errorMsg} numberOfLines={1}>
              {error.message}
            </Text>
          </View>
          <TouchableOpacity
            onPress={refetch}
            activeOpacity={0.7}
            style={styles.retryBtn}
          >
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {isInitialLoading ? (
        <View style={styles.heroWrap}>
          <HeroSkeleton />
        </View>
      ) : hero ? (
        <View style={styles.heroWrap}>
          <WeddingHeroCard
            name={hero.wedding.event_name ?? 'Untitled wedding'}
            date={hero.wedding.event_date}
            stats={statsFor(hero.wedding.id)}
            eyebrow={hero.eyebrow}
            onPress={() => handleCardPress(hero.wedding)}
          />
        </View>
      ) : null}
    </View>
  );

  const renderEmpty = () => {
    if (isInitialLoading) {
      return (
        <View style={styles.skeletonList}>
          <RowSkeleton />
          <View style={{ height: 12 }} />
          <RowSkeleton />
          <View style={{ height: 12 }} />
          <RowSkeleton />
        </View>
      );
    }
    if (error && !hasAnyData) {
      return (
        <View style={styles.errorEmpty}>
          <Text style={styles.errorEmptyHeading}>Couldn&apos;t load weddings</Text>
          <Text style={styles.errorEmptySub} numberOfLines={3}>
            {error.message}
          </Text>
          <View style={{ marginTop: 18, width: '70%' }}>
            <PillButton label="Retry" onPress={refetch} variant="ghost" />
          </View>
        </View>
      );
    }
    return (
      <View style={styles.welcome}>
        <View style={styles.welcomeMark}>
          <EnvelopeMark size={48} color={TOKENS.accent} strokeWidth={1.4} />
        </View>
        <Text style={styles.welcomeHeading}>Your first lifafa starts here</Text>
        <Text style={styles.welcomeSub}>
          Log every gift, every guest, every wedding. Privately, in your pocket.
        </Text>
      </View>
    );
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />
      <Grain opacity={0.045} />

      <SectionList
        sections={sections}
        keyExtractor={w => w.id}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeaderWrap}>
            <SectionHeader label={section.title} count={section.data.length} />
          </View>
        )}
        renderItem={({ item, section }) => (
          <View style={styles.rowWrap}>
            <WeddingRow
              name={item.event_name ?? 'Untitled wedding'}
              date={item.event_date}
              stats={statsFor(item.id)}
              variant={section.title === 'PAST' ? 'past' : 'upcoming'}
              onPress={() => handleCardPress(item)}
            />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListHeaderComponent={renderListHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: listBottomPadding, flexGrow: 1 },
        ]}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading && hasAnyData}
            onRefresh={refetch}
            tintColor={TOKENS.white}
          />
        }
      />

      <View style={[styles.ctaWrap, { bottom: ctaBottomOffset }]}>
        <PillButton label="+ Add new event" onPress={goAdd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingBottom: 18,
    gap: 12,
  },
  headerLeft: {
    flex: 1,
    gap: 4,
  },
  eyebrow: {
    fontFamily: FONTS.bodyMed,
    fontSize: 11,
    letterSpacing: 2.4,
    color: TOKENS.dim,
  },
  title: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    lineHeight: 32,
    color: TOKENS.white,
    letterSpacing: -0.56,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  countChip: {
    minWidth: 32,
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 14,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: TOKENS.offWhite,
    letterSpacing: 0.2,
  },
  profileChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileGlyph: { fontSize: 16 },

  heroWrap: {
    marginBottom: 4,
  },

  sectionHeaderWrap: {
    paddingHorizontal: 0,
  },
  rowWrap: {
    paddingHorizontal: 0,
  },

  errorStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(232,160,176,0.35)',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  errorTitle: {
    fontFamily: FONTS.bodySemi,
    fontSize: 13,
    color: TOKENS.white,
  },
  errorMsg: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: TOKENS.dim,
    marginTop: 2,
  },
  retryBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.borderMid,
  },
  retryText: {
    fontFamily: FONTS.bodySemi,
    fontSize: 12,
    color: TOKENS.white,
    letterSpacing: 0.2,
  },

  errorEmpty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 40,
    paddingHorizontal: 20,
    gap: 8,
  },
  errorEmptyHeading: {
    fontFamily: FONTS.heading,
    fontSize: 22,
    color: TOKENS.white,
    letterSpacing: -0.44,
    textAlign: 'center',
  },
  errorEmptySub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.dim,
    textAlign: 'center',
    lineHeight: 20,
  },

  skeletonList: {
    paddingTop: 4,
  },

  welcome: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 32,
    paddingHorizontal: 20,
    gap: 14,
  },
  welcomeMark: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(212,204,240,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(212,204,240,0.28)',
    marginBottom: 4,
  },
  welcomeHeading: {
    fontFamily: FONTS.heading,
    fontSize: 24,
    lineHeight: 30,
    color: TOKENS.white,
    letterSpacing: -0.48,
    textAlign: 'center',
    maxWidth: 280,
  },
  welcomeSub: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 20,
    color: TOKENS.dim,
    textAlign: 'center',
    maxWidth: 300,
  },

  ctaWrap: {
    position: 'absolute',
    left: 20,
    right: 20,
  },
});
