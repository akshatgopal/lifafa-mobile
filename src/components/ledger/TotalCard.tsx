import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TOKENS, FONTS } from '../../constants/tokens';
import { formatInr } from '../../utils/currency';

interface TotalCardProps {
  total: number;
  giftsTodayCount: number;
  loading?: boolean;
}

export function TotalCard({ total, giftsTodayCount, loading }: TotalCardProps) {
  return (
    <View style={styles.card}>
      <ImageBackground
        source={require('../../../assets/images/card-background.png')}
        style={styles.image}
        imageStyle={styles.imageInner}
        resizeMode="cover"
      >
        <View style={styles.dim} pointerEvents="none" />

        <View style={styles.content}>
          <Text style={styles.eyebrow}>TOTAL RECEIVED</Text>
          <Text
            style={styles.amount}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.6}
          >
            {loading ? '—' : formatInr(total)}
          </Text>
          {giftsTodayCount > 0 ? (
            <View style={styles.chip}>
              <View style={styles.chipDot} />
              <Text style={styles.chipText}>
                +{giftsTodayCount} {giftsTodayCount === 1 ? 'gift' : 'gifts'} today
              </Text>
            </View>
          ) : (
            <Text style={styles.chipMutedText}>No gifts logged today yet</Text>
          )}
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 30,
    overflow: 'hidden',
    minHeight: 168,
    // backgroundColor: '#1c1530',
    borderWidth: 1,
    borderColor: 'rgba(253,252,252,0.18)',
  },
  image: {
    flex: 1,
    minHeight: 168,
    paddingVertical: 22,
    paddingHorizontal: 22,
    justifyContent: 'center',
  },
  imageInner: {
    borderRadius: 24,
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.234)',
  },
  content: {
    gap: 10,
    maxWidth: '70%',
  },
  eyebrow: {
    fontFamily: FONTS.bodyMed,
    fontSize: 11,
    letterSpacing: 1.6,
    color: TOKENS.offWhite,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(8,6,18,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  amount: {
    fontFamily: FONTS.bodySemi,
    fontSize: 38,
    lineHeight: 44,
    letterSpacing: -1.2,
    color: TOKENS.white,
    textShadowColor: 'rgba(8,6,18,0.65)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  chip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(8,6,18,0.45)',
    borderColor: 'rgba(212,204,240,0.55)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  chipDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: TOKENS.accent,
  },
  chipText: {
    fontFamily: FONTS.bodyMed,
    fontSize: 11,
    color: TOKENS.accentLight,
    letterSpacing: 0.2,
  },
  chipMutedText: {
    fontFamily: FONTS.body,
    fontSize: 11,
    color: TOKENS.offWhite,
    letterSpacing: 0.2,
    textShadowColor: 'rgba(8,6,18,0.55)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
