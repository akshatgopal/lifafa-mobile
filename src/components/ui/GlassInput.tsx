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

// Editorial-bare contained input. Filename retained for backwards
// compatibility; the "glass" channel is gone — surface is white-on-eggshell
// with a 1px Chalk border and 0px radius.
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
        placeholderTextColor={TOKENS.slate}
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
    borderRadius: 0,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    overflow: 'hidden',
  },
  containerActive: {
    borderColor: TOKENS.obsidian,
  },
  prefixBox: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRightWidth: 1,
    borderRightColor: TOKENS.chalk,
    justifyContent: 'center',
  },
  prefixText: {
    fontFamily: FONTS.mono,
    fontSize: 14,
    color: TOKENS.obsidian,
  },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontFamily: FONTS.mono,
    fontSize: 16,
    color: TOKENS.obsidian,
    letterSpacing: 0,
  },
});
