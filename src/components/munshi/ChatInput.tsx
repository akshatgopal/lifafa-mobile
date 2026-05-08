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
          placeholderTextColor={TOKENS.slate}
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
            stroke={ready ? TOKENS.eggshell : TOKENS.slate}
            strokeWidth={1.6}
            strokeLinejoin="round"
            fill={ready ? TOKENS.eggshell : 'none'}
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
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    borderRadius: 0,
    paddingVertical: 4,
    paddingHorizontal: 16,
    minHeight: 48,
    maxHeight: 130,
    justifyContent: 'center',
  },
  input: {
    fontFamily: FONTS.body,
    fontSize: 16,
    lineHeight: 24,
    color: TOKENS.obsidian,
    paddingVertical: 8,
    margin: 0,
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 9999,
    backgroundColor: TOKENS.obsidian,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDim: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
  },
});
