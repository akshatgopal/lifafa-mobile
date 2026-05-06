import React from 'react';
import { Tabs } from 'expo-router';
import { CustomTabBar } from '../../src/components/ui/CustomTabBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: 'Weddings' }} />
      <Tabs.Screen name="munshi" options={{ title: 'Munshi' }} />
      <Tabs.Screen name="analytics" options={{ title: 'Analytics' }} />
      <Tabs.Screen name="more" options={{ title: 'More' }} />
      <Tabs.Screen
        name="new-wedding"
        options={{ title: 'New Wedding', tabBarStyle: { display: 'none' } }}
      />
    </Tabs>
  );
}
