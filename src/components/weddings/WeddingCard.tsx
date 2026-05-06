import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import { formatEventDate } from '../../utils/date';

interface WeddingCardProps {
  name: string;
  date: string | null;
  onPress?: () => void;
}

export function WeddingCard({ name, date, onPress }: WeddingCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.card}
    >
      <View style={styles.left}>
        <Text style={styles.name} numberOfLines={1}>
          {name || 'Untitled wedding'}
        </Text>
        {date ? (
          <Text style={styles.date}>{formatEventDate(date)}</Text>
        ) : (
          <Text style={styles.date}>Date TBD</Text>
        )}
      </View>
      <View style={styles.envelopeWrap}>
        <Image
          source={require('../../../assets/images/lifafa-logo.png')}
          style={styles.envelope}
          resizeMode="cover"
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: TOKENS.glass,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: TOKENS.border,
    paddingVertical: 16,
    paddingHorizontal: 18,
    gap: 14,
  },
  left: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontFamily: FONTS.bodySemi,
    fontSize: 16,
    color: TOKENS.white,
    letterSpacing: -0.2,
  },
  date: {
    fontFamily: FONTS.body,
    fontSize: 12,
    color: TOKENS.dim,
  },
  envelopeWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: TOKENS.border,
  },
  envelope: {
    width: '100%',
    height: '100%',
  },
});
