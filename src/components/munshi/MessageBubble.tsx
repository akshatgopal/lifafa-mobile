import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TOKENS, FONTS } from '../../constants/tokens';
import { relativeTime } from '../../utils/relativeTime';
import type { ChatMessage } from '../../hooks/useChat';

interface MessageBubbleProps {
  message: ChatMessage;
  onRetry?: (id: string) => void;
}

export function MessageBubble({ message, onRetry }: MessageBubbleProps) {
  if (message.role === 'error') {
    return (
      <View style={[styles.row, styles.rowBot]}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onRetry?.(message.id)}
          style={[styles.bubble, styles.errorBubble]}
        >
          <Text style={styles.errorText}>{message.text}</Text>
          <Text style={styles.errorRetry}>Tap to retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isUser = message.role === 'user';

  return (
    <View style={[styles.row, isUser ? styles.rowUser : styles.rowBot]}>
      <View
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.botBubble,
        ]}
      >
        <Text style={[styles.text, isUser ? styles.userText : styles.botText]}>
          {message.text}
        </Text>
      </View>
      <Text
        style={[
          styles.timestamp,
          isUser ? styles.timestampUser : styles.timestampBot,
        ]}
      >
        {relativeTime(message.created_at)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    marginBottom: 8,
  },
  rowUser: {
    alignItems: 'flex-end',
  },
  rowBot: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '86%',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  botBubble: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    borderRadius: 16,
    borderTopLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: TOKENS.obsidian,
    borderRadius: 16,
    borderTopRightRadius: 4,
  },
  errorBubble: {
    backgroundColor: TOKENS.glass,
    borderWidth: 1,
    borderColor: TOKENS.obsidian,
    borderRadius: 16,
    borderTopLeftRadius: 4,
  },
  text: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 20,
  },
  botText: {
    color: TOKENS.obsidian,
  },
  userText: {
    color: TOKENS.eggshell,
  },
  errorText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 20,
    color: TOKENS.obsidian,
  },
  errorRetry: {
    fontFamily: FONTS.bodySemi,
    fontSize: 13,
    color: TOKENS.obsidian,
    marginTop: 6,
    letterSpacing: 0.5,
    textDecorationLine: 'underline',
  },
  timestamp: {
    fontFamily: FONTS.body,
    fontSize: 11,
    color: TOKENS.slate,
    marginTop: 4,
    letterSpacing: 0,
  },
  timestampUser: {
    marginRight: 4,
  },
  timestampBot: {
    marginLeft: 4,
  },
});
