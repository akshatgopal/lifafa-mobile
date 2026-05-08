import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Tabs, useLocalSearchParams, useRouter, usePathname } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Grain } from '../../../src/components/ui/Grain';
import { PillButton } from '../../../src/components/ui/PillButton';
import { AddGiftSheet } from '../../../src/components/ledger/AddGiftSheet';
import {
  WeddingTabBar,
  WEDDING_TAB_BAR_HEIGHT,
  WEDDING_TAB_BAR_BOTTOM_GAP,
} from '../../../src/components/wedding/WeddingTabBar';
import {
  WeddingProvider,
  type WeddingContextValue,
} from '../../../src/lib/weddingContext';
import { formatEventDate } from '../../../src/utils/date';
import { TOKENS, FONTS } from '../../../src/constants/tokens';

const TOP_BAR_PADDING_TOP = 12;
const TOP_BAR_HEIGHT_BASE = 60;
const CTA_HEIGHT = 52;
const CTA_GAP_ABOVE_TAB_BAR = 14;

export default function WeddingLayout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id: string; name?: string; date?: string }>();
  const pathname = usePathname();
  const isMunshiTab = pathname?.endsWith('/munshi') ?? false;

  const id = String(params.id ?? '');
  const name = params.name ? String(params.name) : 'Wedding';
  const date = params.date && params.date !== '' ? String(params.date) : null;

  const [sheetVisible, setSheetVisible] = useState(false);
  const [refreshSignal, setRefreshSignal] = useState(0);
  const bumpRefresh = useCallback(() => setRefreshSignal(s => s + 1), []);

  const topBarHeight = insets.top + TOP_BAR_PADDING_TOP + TOP_BAR_HEIGHT_BASE;
  const tabBarTotal =
    Math.max(insets.bottom, 8) + WEDDING_TAB_BAR_BOTTOM_GAP + WEDDING_TAB_BAR_HEIGHT;
  const bottomReserved = tabBarTotal + CTA_HEIGHT + CTA_GAP_ABOVE_TAB_BAR;
  const ctaBottom = tabBarTotal + CTA_GAP_ABOVE_TAB_BAR;

  const ctxValue = useMemo<WeddingContextValue>(
    () => ({
      id,
      name,
      date,
      topBarHeight,
      bottomReserved,
      refreshSignal,
      bumpRefresh,
    }),
    [id, name, date, topBarHeight, bottomReserved, refreshSignal, bumpRefresh]
  );

  return (
    <WeddingProvider value={ctxValue}>
      <View style={StyleSheet.absoluteFill}>
        <LinearGradient
          colors={TOKENS.gradPrimary as unknown as [string, string, ...string[]]}
          locations={TOKENS.gradPrimaryLoc as unknown as [number, number, ...number[]]}
          style={StyleSheet.absoluteFill}
        />
        <Grain opacity={0.045} />

        <View style={[styles.topBar, { paddingTop: insets.top + TOP_BAR_PADDING_TOP }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            style={styles.backChip}
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <View style={styles.titleWrap}>
            <Text style={styles.titleName} numberOfLines={1}>
              {name}
            </Text>
            <Text style={styles.chevron}>▾</Text>
          </View>

          <View style={styles.topRight}>
            {date ? (
              <View style={styles.dateChip}>
                <Text style={styles.dateChipText}>{formatEventDate(date)}</Text>
              </View>
            ) : null}
          </View>
        </View>

        <Tabs
          tabBar={props => <WeddingTabBar {...props} />}
          screenOptions={{
            headerShown: false,
            sceneStyle: { backgroundColor: 'transparent' },
          }}
        >
          <Tabs.Screen name="index" options={{ title: 'Gifts' }} />
          <Tabs.Screen name="munshi" options={{ title: 'Munshi' }} />
          <Tabs.Screen name="analytics" options={{ title: 'Analytics' }} />
        </Tabs>

        {!sheetVisible && !isMunshiTab ? (
          <View style={[styles.ctaWrap, { bottom: ctaBottom }]} pointerEvents="box-none">
            <PillButton
              label="+ Add gift"
              onPress={() => setSheetVisible(true)}
            />
          </View>
        ) : null}

        {id ? (
          <AddGiftSheet
            visible={sheetVisible}
            weddingId={id}
            weddingName={name}
            onClose={() => setSheetVisible(false)}
            onAdded={bumpRefresh}
          />
        ) : null}
      </View>
    </WeddingProvider>
  );
}

const styles = StyleSheet.create({
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 10,
    zIndex: 10,
  },
  backChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: TOKENS.white,
    fontSize: 22,
    lineHeight: 22,
    marginTop: -2,
  },
  titleWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  titleName: {
    fontFamily: FONTS.bodySemi,
    fontSize: 16,
    letterSpacing: -0.2,
    color: TOKENS.white,
    flexShrink: 1,
  },
  chevron: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: TOKENS.dim,
    marginTop: 2,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.border,
  },
  dateChipText: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: TOKENS.offWhite,
    letterSpacing: 0.2,
  },
  ctaWrap: {
    position: 'absolute',
    left: 20,
    right: 20,
  },
});
