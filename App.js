import React, { useState, useRef } from 'react';
import { StatusBar, Animated, Easing, Dimensions, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WelcomeScreen from './components/WelcomeScreen';
import ChatScreen from './components/ChatScreen';

const { width } = Dimensions.get('window');

export default function App() {
  const [showChat, setShowChat] = useState(false);
  // 0 = welcome, 1 = chat
  const transition = useRef(new Animated.Value(0)).current;

  const handleStartChat = () => {
    Animated.timing(transition, {
      toValue: 1,
      duration: 800,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => setShowChat(true));
  };

  const handleBack = () => {
    Animated.timing(transition, {
      toValue: 0,
      duration: 800,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: true,
    }).start(() => setShowChat(false));
  };

  // Welcome screen interpolations (fade out & scale down)
  const welcomeOpacity = transition.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0, 0],
  });
  const welcomeScale = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.9],
  });

  // Chat screen interpolations (fade in & scale up)
  const chatOpacity = transition.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0, 1],
  });
  const chatScale = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1],
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      {/* Welcome Screen */}
      <Animated.View
        style={[StyleSheet.absoluteFillObject, { opacity: welcomeOpacity }]}
        pointerEvents={showChat ? 'none' : 'auto'}
      >
        <WelcomeScreen onStartChat={handleStartChat} />
      </Animated.View>
      {/* Chat Screen */}
      <Animated.View
        style={[StyleSheet.absoluteFillObject, { opacity: chatOpacity, transform: [{ scale: chatScale }] }]}
        pointerEvents={showChat ? 'auto' : 'none'}
      >
        <ChatScreen onBack={handleBack} />
      </Animated.View>
    </SafeAreaView>
  );
}
