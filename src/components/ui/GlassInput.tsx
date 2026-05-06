import React from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';

interface GlassInputProps extends TextInputProps {
  prefix?: string;
  containerStyle?: ViewStyle;
  active?: boolean;
}

export function GlassInput({
  prefix,
  containerStyle,
  active,
  style,
  ...rest
}: GlassInputProps) {
  return (
    <View
      style={[
        styles.container,
        active && styles.containerActive,
        containerStyle,
      ]}
    >
      {prefix ? (
        <View style={styles.prefixBox}>
          <Text style={styles.prefixText}>{prefix}</Text>
        </View>
      ) : null}
      <TextInput
        placeholderTextColor={TOKENS.dim}
        style={[styles.input, style]}
        {...rest}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: TOKENS.glass,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: TOKENS.border,
    overflow: 'hidden',
  },
  containerActive: {
    borderColor: 'rgba(180,160,240,0.5)',
  },
  prefixBox: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRightWidth: 1,
    borderRightColor: TOKENS.border,
    justifyContent: 'center',
  },
  prefixText: {
    fontFamily: FONTS.mono,
    fontSize: 15,
    color: TOKENS.white,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: FONTS.mono,
    fontSize: 16,
    color: TOKENS.white,
    letterSpacing: 0.4,
  },
});
