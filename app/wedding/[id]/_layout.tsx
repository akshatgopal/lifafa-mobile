import React, { useCallback, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Tabs, useLocalSearchParams, useRouter, usePathname } from 'expo-router';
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
      <View style={[StyleSheet.absoluteFill, styles.canvas]}>
        <Grain opacity={0.02} />

        <View
          style={[
            styles.topBar,
            { paddingTop: insets.top + TOP_BAR_PADDING_TOP },
          ]}
        >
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
          </View>

          <View style={styles.topRight}>
            {date ? (
              <View style={styles.dateChip}>
                <Text style={styles.dateChipText}>{formatEventDate(date)}</Text>
              </View>
            ) : null}
          </View>
        </View>

        <View style={[styles.topBarDivider, { top: topBarHeight - 1 }]} />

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
              label="Add gift"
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
  canvas: {
    backgroundColor: TOKENS.eggshell,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 12,
    zIndex: 10,
    backgroundColor: TOKENS.eggshell,
  },
  topBarDivider: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: TOKENS.chalk,
    zIndex: 9,
  },
  backChip: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: TOKENS.obsidian,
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
    fontFamily: FONTS.heading,
    fontSize: 18,
    letterSpacing: -0.36,
    color: TOKENS.obsidian,
    flexShrink: 1,
  },
  topRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dateChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
  },
  dateChipText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: TOKENS.gravel,
  },
  ctaWrap: {
    position: 'absolute',
    left: 20,
    right: 20,
  },
});
