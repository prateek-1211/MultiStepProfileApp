import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../src/redux/store';
import { Slot } from 'expo-router';
import { View } from 'react-native';

export default function RootLayout() {
  return (
    <Provider store={store}>
      <View style={{ flex: 1 }}>
        <Slot />
      </View>
    </Provider>
  );
}
