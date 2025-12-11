import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Animated,
    Easing
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';


const WelcomeScreen = ({ onStartChat }) => {
    // Animation values
    const bounceAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Fade in animation
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
        }).start();

        // Bouncing animation for icon
        Animated.loop(
            Animated.sequence([
                Animated.timing(bounceAnim, {
                    toValue: -15,
                    duration: 1000,
                    easing: Easing.bezier(0.33, 0.66, 0.66, 1),
                    useNativeDriver: true,
                }),
                Animated.timing(bounceAnim, {
                    toValue: 0,
                    duration: 1000,
                    easing: Easing.bezier(0.33, 0, 0.66, 0.33),
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Pulsing animation for button
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.05,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);
    // Static background gradient
    const staticColors = ['#FF6B35', '#FF8C42', '#FFA85C'];
    return (
        <LinearGradient
            colors={staticColors}
            style={{ flex: 1 }}
        >

            <SafeAreaView style={styles.container}>
                <Animated.View style={[styles.scrollContent, { opacity: fadeAnim }]}>
                    {/* Header with Animated Icon */}
                    <View style={styles.header}>
                        <Animated.View
                            style={{
                                transform: [{ translateY: bounceAnim }],
                            }}
                        >
                            <View style={styles.avatar}>
                                <Ionicons name="book" size={44} color="#FF6B35" />
                            </View>
                        </Animated.View>
                        <Text style={styles.title}>SerbaTech</Text>
                        <Text style={styles.subtitle}>Solusi Lengkap Buku & Elektronik Anda!</Text>
                    </View>

                    {/* Features */}
                    <View style={styles.featuresContainer}>
                        <Text style={styles.featuresTitle}>Yang bisa saya bantu:</Text>

                        <View style={styles.featureItem}>
                            <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                            <Text style={styles.featureText}>Cek stok buku, pensil, dan laptop</Text>
                        </View>

                        <View style={styles.featureItem}>
                            <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                            <Text style={styles.featureText}>Hitung total harga pesanan</Text>
                        </View>

                        <View style={styles.featureItem}>
                            <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                            <Text style={styles.featureText}>Buat pesanan dengan mudah</Text>
                        </View>

                        <View style={styles.featureItem}>
                            <Ionicons name="checkmark-circle" size={24} color="#FF6B35" />
                            <Text style={styles.featureText}>Dapatkan struk pemesanan</Text>
                        </View>
                    </View>

                    {/* Info Box */}
                    <View style={styles.infoBox}>
                        <Ionicons name="information-circle" size={24} color="#FF6B35" />
                        <Text style={styles.infoText}>
                            Gunakan bahasa natural untuk bertanya. Saya akan bantu dengan ramah!
                        </Text>
                    </View>

                    {/* Animated Start Button */}
                    <Animated.View
                        style={{
                            transform: [{ scale: pulseAnim }],
                        }}
                    >
                        <TouchableOpacity
                            style={styles.startButton}
                            onPress={onStartChat}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.startButtonText}>Mulai Chat</Text>
                            <Ionicons name="arrow-forward" size={24} color="#FF6B35" />
                        </TouchableOpacity>
                    </Animated.View>

                    {/* Footer */}
                    <Text style={styles.footer}>Dibuat oleh RANDI SAHPUTRA</Text>
                </Animated.View>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    scrollContent: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    avatar: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: 'white',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 20,
        textAlign: 'center',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        fontSize: 18,
        color: 'white',
        marginTop: 8,
        textAlign: 'center',
        opacity: 0.95,
    },
    featuresContainer: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
    },
    featuresTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    featureText: {
        fontSize: 16,
        color: '#555',
        marginLeft: 12,
        flex: 1,
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 16,
        marginBottom: 30,
        elevation: 2,
    },
    infoText: {
        fontSize: 14,
        color: '#333',
        marginLeft: 12,
        flex: 1,
        lineHeight: 20,
    },
    startButton: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    startButtonText: {
        color: '#FF6B35',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 8,
    },
    footer: {
        textAlign: 'center',
        color: 'white',
        fontSize: 12,
        marginTop: 10,
        opacity: 0.8,
    },
});

export default WelcomeScreen;
