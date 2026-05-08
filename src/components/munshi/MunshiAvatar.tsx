import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { TOKENS } from '../../constants/tokens';

interface MunshiAvatarProps {
  size?: number;
}

export function MunshiAvatar({ size = 140 }: MunshiAvatarProps) {
  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <Image
        source={require('../../../assets/images/chat-bot-logo.png')}
        style={{ width: size, height: size }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: TOKENS.chalk,
    backgroundColor: TOKENS.glass,
  },
});
