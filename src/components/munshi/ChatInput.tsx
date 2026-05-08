import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { TOKENS, FONTS } from '../../constants/tokens';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');
  const trimmed = value.trim();
  const ready = trimmed.length > 0 && !disabled;

  const submit = () => {
    if (!ready) return;
    onSend(trimmed);
    setValue('');
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.field}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Ask Munshi anything…"
          placeholderTextColor={TOKENS.dim}
          style={styles.input}
          multiline
          maxLength={500}
          returnKeyType="send"
          blurOnSubmit
          onSubmitEditing={submit}
          editable={!disabled}
          textAlignVertical="center"
        />
      </View>

      <TouchableOpacity
        onPress={submit}
        activeOpacity={ready ? 0.85 : 1}
        disabled={!ready}
        style={[styles.sendBtn, !ready && styles.sendBtnDim]}
        accessibilityRole="button"
        accessibilityLabel="Send message"
      >
        <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
          <Path
            d="M2 8 L14 2 L11 14 L7 9 Z"
            stroke={ready ? TOKENS.ctaText : TOKENS.dim}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill={ready ? TOKENS.ctaText : 'none'}
          />
        </Svg>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },
  field: {
    flex: 1,
    backgroundColor: 'rgba(20, 16, 40, 0.695)',
    borderWidth: 1,
    borderColor: 'rgba(253,252,252,0.30)',
    borderRadius: 26,
    paddingVertical: 4,
    paddingHorizontal: 18,
    minHeight: 48,
    maxHeight: 130,
    justifyContent: 'center',
  },
  input: {
    fontFamily: FONTS.body,
    fontSize: 15,
    lineHeight: 20,
    color: TOKENS.white,
    paddingVertical: 8,
    margin: 0,
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: TOKENS.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: 'rgba(212,204,240,1)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.28,
    shadowRadius: 8,
    elevation: 3,
  },
  sendBtnDim: {
    backgroundColor: 'rgba(212,204,240,0.30)',
    shadowOpacity: 0,
    elevation: 0,
  },
});
