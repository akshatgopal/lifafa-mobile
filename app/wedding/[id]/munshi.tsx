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
} from '../../../src/components/wedding/WeddingTabBar';
import { TOKENS, FONTS } from '../../../src/constants/tokens';

const SUGGESTED = [
  'Who gave the most?',
  'How many gifts did we get today?',
  'Show all cash gifts',
  'Any pending envelopes?',
];

const CHAT_INPUT_GAP_ABOVE_TAB_BAR = 28;
const CHAT_INPUT_HEIGHT = 56;

export default function MunshiTab() {
  const { id, name, topBarHeight } = useWeddingContext();
  const insets = useSafeAreaInsets();
  const { messages, sending, send, retry } = useChat(id);
  const scrollRef = useRef<ScrollView>(null);

  const tabBarTotal =
    Math.max(insets.bottom, 8) + CHAT_INPUT_GAP_ABOVE_TAB_BAR;
  console.log('tabBarTotal', tabBarTotal, { insets, topBarHeight });
  // Dock sits flush against the tab bar (bottom = tabBarTotal) so the eggshell
  // strip extends without gap. The padding inside controls visual breathing.
  const inputBottomOffset = tabBarTotal;
  const scrollBottomPadding = inputBottomOffset + CHAT_INPUT_HEIGHT + 28;

  const showSuggestions = messages.length === 0 && !sending;

  useEffect(() => {
    const t = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 50);
    return () => clearTimeout(t);
  }, [messages.length, sending]);

  return (
    <View style={StyleSheet.absoluteFill}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : (StatusBar.currentHeight ?? 0)}
        style={{ flex: 1 }}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[
            styles.scroll,
            {
              paddingTop: topBarHeight + 16,
              paddingBottom: scrollBottomPadding,
            },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.intro}>
            <MunshiAvatar size={140} />
            <Text style={styles.introName}>Munshi</Text>
            <Text style={styles.introRole}>Your wedding ledger assistant</Text>
          </View>

          <MessageBubble
            message={{
              id: 'greeting',
              role: 'bot',
              text: `Hi! I'm Munshi.\nAsk me anything about gifts at ${name}.`,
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
    paddingHorizontal: 20,
    gap: 12,
  },
  intro: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  introName: {
    fontFamily: FONTS.heading,
    fontSize: 28,
    color: TOKENS.obsidian,
    letterSpacing: -0.56,
    lineHeight: 32,
    marginTop: 12,
  },
  introRole: {
    fontFamily: FONTS.body,
    fontSize: 14,
    color: TOKENS.gravel,
    lineHeight: 20,
  },
  inputDock: {
    // backgroundColor: 'red', // for debugging
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: TOKENS.eggshell,
    borderTopWidth: 1,
    borderTopColor: TOKENS.chalk,
    paddingTop: 12,
    paddingBottom: 14,
  },
});
