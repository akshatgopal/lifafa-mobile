import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useWeddingContext } from '../../../src/lib/weddingContext';
import { useChat } from '../../../src/hooks/useChat';
import { MunshiAvatar } from '../../../src/components/munshi/MunshiAvatar';
import { MessageBubble } from '../../../src/components/munshi/MessageBubble';
import { TypingDots } from '../../../src/components/munshi/TypingDots';
import { SuggestedPrompts } from '../../../src/components/munshi/SuggestedPrompts';
import { ChatInput } from '../../../src/components/munshi/ChatInput';
import {
  WEDDING_TAB_BAR_HEIGHT,
  WEDDING_TAB_BAR_BOTTOM_GAP,
} from '../../../src/components/wedding/WeddingTabBar';
import { TOKENS, FONTS } from '../../../src/constants/tokens';

const SUGGESTED = [
  'Who gave the most?',
  'How many gifts did we get today?',
  'Show all cash gifts',
  'Any pending envelopes?',
];

const CHAT_INPUT_GAP_ABOVE_TAB_BAR = 12;
const CHAT_INPUT_HEIGHT = 56;

export default function MunshiTab() {
  const { id, name, topBarHeight } = useWeddingContext();
  const insets = useSafeAreaInsets();
  const { messages, sending, send, retry } = useChat(id);
  const scrollRef = useRef<ScrollView>(null);

  const tabBarTotal =
    Math.max(insets.bottom, 8) + WEDDING_TAB_BAR_BOTTOM_GAP + WEDDING_TAB_BAR_HEIGHT;
  const inputBottomOffset = tabBarTotal + CHAT_INPUT_GAP_ABOVE_TAB_BAR;
  const scrollBottomPadding = inputBottomOffset + CHAT_INPUT_HEIGHT + 12;

  const showSuggestions = messages.length === 0 && !sending;

  useEffect(() => {
    // Scroll to bottom whenever messages or typing-dots change.
    const t = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 50);
    return () => clearTimeout(t);
  }, [messages.length, sending]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={TOKENS.gradWarm as unknown as [string, string, ...string[]]}
        locations={TOKENS.gradWarmLoc as unknown as [number, number, ...number[]]}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : (StatusBar.currentHeight ?? 0)}
        style={{ flex: 1 }}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            styles.scroll,
            {
              paddingTop: topBarHeight + 12,
              paddingBottom: scrollBottomPadding,
            },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.intro}>
            <MunshiAvatar size={160} />
            <Text style={styles.introName}>Munshi</Text>
            <Text style={styles.introRole}>Your wedding ledger assistant</Text>
          </View>

          <MessageBubble
            message={{
              id: 'greeting',
              role: 'bot',
              text: `Hi! I'm Munshi 👋\nAsk me anything about gifts at ${name}.`,
              created_at: new Date().toISOString(),
            }}
          />

          {showSuggestions ? (
            <SuggestedPrompts prompts={SUGGESTED} onPick={send} disabled={sending} />
          ) : null}

          {messages.map(m => (
            <MessageBubble key={m.id} message={m} onRetry={retry} />
          ))}

          {sending ? <TypingDots /> : null}
        </ScrollView>

        <View
          style={[
            styles.inputDock,
            {
              bottom: inputBottomOffset,
              paddingHorizontal: 16,
            },
          ]}
        >
          <ChatInput onSend={send} disabled={sending} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 18,
    gap: 10,
  },
  intro: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 18,
  },
  introName: {
    fontFamily: FONTS.heading,
    fontSize: 22,
    color: TOKENS.white,
    letterSpacing: -0.44,
    marginTop: 8,
  },
  introRole: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: TOKENS.offWhite,
    letterSpacing: 0.2,
  },
  inputDock: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});
