import React from 'react';
import { Stack } from 'expo-router';

export default function RootStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: 'transparent' },
        animation: 'fade',
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="new-wedding" options={{ animation: 'slide_from_bottom' }} />
    </Stack>
  );
}
