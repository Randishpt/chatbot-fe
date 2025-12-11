// ChatScreen component without voice features
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Alert,
  BackHandler,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Use local network IP for physical device
const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.100.99:3003';
const API_URL = `${API_BASE}/api/chat`;

const ChatScreen = ({ onBack }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Halo! Saya Asisten SerbaTech. Saya bisa membantu Anda memeriksa stok buku, pensil, laptop atau membuat pesanan. Ada yang bisa saya bantu?',
      isUser: false,
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef(null);

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;
    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      isUser: true,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
          timestamp: new Date().toISOString(),
        }),
      });
      if (!response.ok) {
        const err = await response.text();
        console.error('Error response:', err);
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      const botMessage = {
        id: Date.now(),
        text: data.response || data.message || 'Tidak ada balasan dari server',
        isUser: false,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error detail:', {
        name: error.name,
        message: error.message,
        stack: error.stack,
        inputMessage,
        timestamp: new Date().toISOString(),
      });
      const friendlyErrors = [
        'Maaf, sepertinya ada masalah koneksi. Coba lagi ya! 🙏',
        'Ups! Sepertinya server sedang sibuk. Coba beberapa saat lagi.',
        'Maaf, saya sedang mengalami gangguan. Mohon coba lagi.',
        'Koneksi terputus. Pastikan perangkat terhubung ke jaringan yang sama dengan server.',
      ];
      const errorMessage = {
        id: Date.now(),
        text: friendlyErrors[Math.floor(Math.random() * friendlyErrors.length)],
        isUser: false,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  // Auto-scroll to latest message
  useEffect(() => {
    if (flatListRef.current) {
      setTimeout(() => flatListRef.current.scrollToEnd({ animated: true }), 100);
    }
  }, [messages]);

  // Handle Android back button
  useEffect(() => {
    const backAction = () => {
      if (onBack) {
        onBack();
        return true;
      }
      return false;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [onBack]);

  const renderMessage = ({ item }) => (
    <View style={[styles.messageContainer, item.isUser ? styles.userMessageContainer : styles.botMessageContainer]}>
      {!item.isUser && (
        <View style={styles.botAvatar}>
          <Ionicons name="book" size={16} color="#FF6B35" />
        </View>
      )}
      <View style={[styles.messageBubble, item.isUser ? styles.userMessageBubble : styles.botMessageBubble]}>
        <Text style={[styles.messageText, item.isUser ? styles.userMessageText : styles.botMessageText]}>{item.text}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <View style={styles.headerAvatar}>
            <Ionicons name="book" size={20} color="white" />
          </View>
          <Text style={styles.headerTitle}>SerbaTech</Text>
        </View>
      </View>
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.messagesContainer}
        onContentSizeChange={() => {
          if (flatListRef.current) flatListRef.current.scrollToEnd({ animated: true });
        }}
      />
      {isTyping && (
        <View style={[styles.messageContainer, styles.botMessageContainer]}>
          <View style={styles.botAvatar}>
            <Ionicons name="book" size={16} color="#FF6B35" />
          </View>
          <View style={[styles.messageBubble, styles.botMessageBubble]}>
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={[styles.typingDot, { marginHorizontal: 4 }]} />
              <View style={styles.typingDot} />
            </View>
          </View>
        </View>
      )}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          value={inputMessage}
          onChangeText={setInputMessage}
          placeholder="Ketik pesan Anda..."
          placeholderTextColor="#999"
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        {inputMessage.trim() && (
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Ionicons name="send" size={24} color="#FF6B35" />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF5F0' },
  header: { backgroundColor: '#FF6B35', padding: 16, flexDirection: 'row', alignItems: 'center', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.2, shadowRadius: 3 },
  backButton: { padding: 4, marginRight: 12 },
  headerContent: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginLeft: 8 },
  headerAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255, 255, 255, 0.3)', alignItems: 'center', justifyContent: 'center' },
  messagesContainer: { padding: 16, paddingBottom: 8 },
  messageContainer: { marginBottom: 12, width: '100%', flexDirection: 'row', alignItems: 'flex-end' },
  userMessageContainer: { justifyContent: 'flex-end' },
  botMessageContainer: { justifyContent: 'flex-start' },
  botAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: 'white', alignItems: 'center', justifyContent: 'center', marginRight: 8, elevation: 2 },
  messageBubble: { maxWidth: '75%', padding: 12, borderRadius: 16 },
  userMessageBubble: { backgroundColor: '#FF6B35', borderBottomRightRadius: 4 },
  botMessageBubble: { backgroundColor: 'white', borderBottomLeftRadius: 4, elevation: 1 },
  messageText: { fontSize: 16, lineHeight: 22 },
  userMessageText: { color: 'white' },
  botMessageText: { color: '#333' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#FFE5D9', elevation: 3 },
  textInput: { flex: 1, backgroundColor: '#FFF5F0', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 16, marginRight: 8, borderWidth: 1, borderColor: '#FFE5D9' },
  sendButton: { padding: 8 },
  typingIndicator: { flexDirection: 'row', padding: 8 },
  typingDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#FF6B35' },
});

export default ChatScreen;
