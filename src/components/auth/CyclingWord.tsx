import React, { useState, useEffect, useRef } from 'react';
import { TextStyle, Animated } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

const WORDS = ['shaadi', 'baraat', 'sangeet', 'milni', 'reception'];

interface CyclingWordProps {
  style?: TextStyle;
}

/**
 * Animates through Hindi wedding terms (~2.2s each) with fade + translateY.
 */
export function CyclingWord({ style }: CyclingWordProps) {
  const [idx, setIdx] = useState(0);
  const opacity = useRef(new Animated.Value(1)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 280, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: -10, duration: 280, useNativeDriver: true }),
      ]).start(() => {
        setIdx(i => (i + 1) % WORDS.length);
        translateY.setValue(10);
        Animated.parallel([
          Animated.timing(opacity, { toValue: 1, duration: 280, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: 0, duration: 280, useNativeDriver: true }),
        ]).start();
      });
    }, 2200);

    return () => clearInterval(interval);
  }, [opacity, translateY]);

  return (
    <Animated.Text
      style={[
        {
          fontFamily: FONTS.heading,
          fontSize: 26,
          letterSpacing: -0.52,
          color: TOKENS.accentLight,
          fontStyle: 'italic',
          opacity,
          transform: [{ translateY }],
        },
        style,
      ]}
    >
      {WORDS[idx]}
    </Animated.Text>
  );
}
