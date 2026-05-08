import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { TOKENS, FONTS } from '../../constants/tokens';

const LABELS: Record<string, string> = {
  index: 'Gifts',
  munshi: 'Munshi',
  analytics: 'Analytics',
};

const ORDER = ['index', 'munshi', 'analytics'];

export const WEDDING_TAB_BAR_HEIGHT = 64;
export const WEDDING_TAB_BAR_BOTTOM_GAP = 12;

export function WeddingTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const visibleRoutes = ORDER
    .map(name => state.routes.find(r => r.name === name))
    .filter((r): r is (typeof state.routes)[number] => !!r);

  if (visibleRoutes.length === 0) return null;

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, 8) },
      ]}
      pointerEvents="box-none"
    >
      <View style={styles.bar}>
        {visibleRoutes.map(route => {
          const focused = state.routes[state.index].key === route.key;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!focused && !event.defaultPrevented) {
              navigation.navigate(route.name as never);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={focused ? { selected: true } : {}}
              accessibilityLabel={LABELS[route.name] ?? route.name}
              onPress={onPress}
              style={styles.item}
              activeOpacity={0.7}
            >
              <View style={styles.iconWrap}>
                {renderGlyph(route.name, focused)}
              </View>
              <Text
                style={[
                  styles.label,
                  focused ? styles.labelActive : styles.labelDim,
                ]}
              >
                {LABELS[route.name] ?? route.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function renderGlyph(name: string, focused: boolean) {
  const color = focused ? TOKENS.obsidian : TOKENS.slate;
  const stroke = 1.6;

  if (name === 'index') {
    return (
      <Svg width={20} height={16} viewBox="0 0 24 18" fill="none">
        <Rect x={1} y={1} width={22} height={16} rx={2.5} stroke={color} strokeWidth={stroke} />
        <Path
          d="M1 2 L12 11 L23 2"
          stroke={color}
          strokeWidth={stroke}
          strokeLinejoin="round"
          fill="none"
        />
      </Svg>
    );
  }
  if (name === 'munshi') {
    return (
      <Svg width={18} height={20} viewBox="0 0 18 20" fill="none">
        <Circle cx={9} cy={5.5} r={3.6} stroke={color} strokeWidth={stroke} />
        <Path
          d="M2 18 c1.6 -4.4 4.6 -6 7 -6 c2.4 0 5.4 1.6 7 6"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
        />
      </Svg>
    );
  }
  // analytics
  return (
    <Svg width={20} height={18} viewBox="0 0 22 18" fill="none">
      <Path
        d="M2 16 L2 12 M8 16 L8 7 M14 16 L14 10 M20 16 L20 4"
        stroke={color}
        strokeWidth={stroke + 0.2}
        strokeLinecap="round"
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: TOKENS.eggshell,
    borderTopWidth: 1,
    borderTopColor: TOKENS.chalk,
    paddingTop: 8,
  },
  bar: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  iconWrap: {
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: FONTS.body,
    fontSize: 11,
    letterSpacing: 0.55,
  },
  labelActive: {
    color: TOKENS.obsidian,
  },
  labelDim: {
    color: TOKENS.gravel,
  },
});
