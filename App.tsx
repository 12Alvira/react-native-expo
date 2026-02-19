import "react-native-gesture-handler";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./app/navigation/AppNavigator";
import tw from "./app/config/tw";

export default function App() {
  return (
    <GestureHandlerRootView style={tw`flex-1 bg-surface`}>
      <SafeAreaProvider>
        <StatusBar style="dark" backgroundColor="#f8fafc" translucent={false} />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
