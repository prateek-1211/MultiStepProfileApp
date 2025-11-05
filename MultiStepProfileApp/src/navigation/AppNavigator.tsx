import React from 'react';
import { View } from 'react-native';
import { Slot } from 'expo-router';

export default function AppNavigator() {
  return (
    <View style={{ flex: 1 }}>
      <Slot />
    </View>
  );
}
