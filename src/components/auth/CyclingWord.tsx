import React, { useState, useEffect, useRef } from 'react';
import { TextStyle, Animated } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

const WORDS = ['shaadi', 'baraat', 'sangeet', 'milni', 'reception'];

interface CyclingWordProps {
  style?: TextStyle;
}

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
          fontSize: 28,
          letterSpacing: -0.56,
          lineHeight: 34,
          color: TOKENS.gravel,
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
