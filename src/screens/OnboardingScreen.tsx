import React from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';

const highlights = ['Biryani', 'Burgers', 'Sushi', 'Pasta', 'Tacos', 'Healthy bowls'];

export default function OnboardingScreen({ navigation }: NativeStackScreenProps<any>) {
    const { finishOnboarding } = useAuth();

    async function handleGetStarted() {
        await finishOnboarding();
        navigation.replace('MainTabs');
    }

    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop' }}
            style={styles.container}
        >
            <View style={styles.scrim}>
                <View>
                    <Text style={styles.kicker}>Welcome</Text>
                    <Text style={styles.title}>Dinner plans, delivered fast.</Text>
                    <Text style={styles.subtitle}>Explore restaurants, open detail pages with params, and manage orders from one nested navigation app.</Text>
                    <View style={styles.chips}>
                        {highlights.map((item) => (
                            <View key={item} style={styles.chip}>
                                <Text style={styles.chipText}>{item}</Text>
                            </View>
                        ))}
                    </View>
                </View>
                <Pressable style={styles.button} onPress={handleGetStarted}>
                    <Text style={styles.buttonText}>Get Started</Text>
                    <Ionicons name="arrow-forward" size={20} color="#ff6b35" />
                </Pressable>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrim: {
        flex: 1,
        backgroundColor: 'rgba(17, 24, 39, 0.48)',
        justifyContent: 'space-between',
        padding: 28,
        paddingTop: 96,
        paddingBottom: 52,
    },
    kicker: { color: '#ffd8c6', fontWeight: '900', textTransform: 'uppercase' },
    title: { color: '#fff', fontSize: 42, fontWeight: '900', marginTop: 10 },
    subtitle: { color: '#fff7ed', fontSize: 16, lineHeight: 24, marginTop: 14 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 24 },
    chip: {
        backgroundColor: 'rgba(255, 255, 255, 0.92)',
        borderRadius: 999,
        paddingHorizontal: 13,
        paddingVertical: 9,
    },
    chipText: { color: '#1f2937', fontWeight: '900' },
    button: {
        alignSelf: 'stretch',
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    buttonText: { color: '#ff6b35', fontWeight: '900', fontSize: 16 },
});
