import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

const OTP_LENGTH = 6;

interface OtpInputProps {
  onComplete: (code: string) => void;
}

/**
 * 6-digit OTP input. Auto-advances on digit entry, supports backspace navigation,
 * fires onComplete when all 6 cells filled.
 */
export function OtpInput({ onComplete }: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const inputs = useRef<(TextInput | null)[]>(Array(OTP_LENGTH).fill(null));

  const handleChange = (text: string, index: number) => {
    const digit = text.replace(/\D/g, '').slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);

    if (digit && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
    if (next.every(d => d) && digit) {
      onComplete(next.join(''));
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace') {
      if (digits[index]) {
        const next = [...digits];
        next[index] = '';
        setDigits(next);
      } else if (index > 0) {
        inputs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <View style={styles.row}>
      {digits.map((digit, i) => (
        <Pressable key={i} onPress={() => inputs.current[i]?.focus()}>
          <TextInput
            ref={el => {
              inputs.current[i] = el;
            }}
            value={digit}
            onChangeText={text => handleChange(text, i)}
            onKeyPress={({ nativeEvent: { key } }) => handleKeyPress(key, i)}
            keyboardType="number-pad"
            maxLength={1}
            style={[styles.box, digit ? styles.boxFilled : styles.boxEmpty]}
            selectTextOnFocus
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
  },
  box: {
    width: 42,
    height: 52,
    borderRadius: 12,
    textAlign: 'center',
    fontFamily: FONTS.mono,
    fontSize: 22,
    color: TOKENS.white,
    borderWidth: 1.5,
  },
  boxEmpty: {
    backgroundColor: TOKENS.glass,
    borderColor: TOKENS.border,
  },
  boxFilled: {
    backgroundColor: TOKENS.glassActive,
    borderColor: TOKENS.borderActive,
  },
});
