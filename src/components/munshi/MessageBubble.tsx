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
    marginBottom: 6,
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
    paddingHorizontal: 14,
  },
  botBubble: {
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(253,252,252,0.20)',
    borderRadius: 18,
    borderTopLeftRadius: 6,
  },
  userBubble: {
    backgroundColor: 'rgba(212,204,240,0.32)',
    borderWidth: 1,
    borderColor: 'rgba(212,204,240,0.50)',
    borderRadius: 18,
    borderTopRightRadius: 6,
  },
  errorBubble: {
    backgroundColor: 'rgba(232,160,176,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(232,160,176,0.40)',
    borderRadius: 18,
    borderTopLeftRadius: 6,
  },
  text: {
    fontFamily: FONTS.body,
    fontSize: 14,
    lineHeight: 20,
  },
  botText: {
    color: TOKENS.white,
  },
  userText: {
    color: TOKENS.white,
  },
  errorText: {
    fontFamily: FONTS.body,
    fontSize: 13,
    lineHeight: 18,
    color: TOKENS.white,
  },
  errorRetry: {
    fontFamily: FONTS.bodyMed,
    fontSize: 11,
    color: '#F1B8C4',
    marginTop: 4,
    letterSpacing: 0.4,
  },
  timestamp: {
    fontFamily: FONTS.body,
    fontSize: 10,
    color: TOKENS.dimmer,
    marginTop: 3,
    letterSpacing: 0.2,
  },
  timestampUser: {
    marginRight: 6,
  },
  timestampBot: {
    marginLeft: 6,
  },
});
