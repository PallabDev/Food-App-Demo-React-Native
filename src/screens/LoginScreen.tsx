import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

const features = ['8 restaurants', '40 menu items', '6 demo orders', 'Live cart badge', 'Drawer profile', 'Search filters'];

export default function LoginScreen() {
    const { signIn } = useAuth();

    return (
        <View style={styles.container}>
            <View style={styles.logo}>
                <Ionicons name="fast-food" size={42} color="#fff" />
            </View>
            <Text style={styles.title}>FoodieGo</Text>
            <Text style={styles.subtitle}>Mock login persists auth state so reloads return to the right flow.</Text>
            <View style={styles.grid}>
                {features.map((feature) => (
                    <View key={feature} style={styles.feature}>
                        <Ionicons name="checkmark-circle" size={16} color="#ff6b35" />
                        <Text style={styles.featureText}>{feature}</Text>
                    </View>
                ))}
            </View>
            <Pressable style={styles.button} onPress={signIn}>
                <Text style={styles.buttonText}>Login</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7', alignItems: 'center', justifyContent: 'center', padding: 28 },
    logo: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: '#ff6b35',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: { color: '#1f2937', fontSize: 38, fontWeight: '900', marginTop: 18 },
    subtitle: { color: '#64748b', textAlign: 'center', lineHeight: 22, marginTop: 10 },
    grid: { alignSelf: 'stretch', gap: 10, marginTop: 24 },
    feature: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    featureText: { color: '#1f2937', fontWeight: '800' },
    button: {
        marginTop: 24,
        backgroundColor: '#ff6b35',
        borderRadius: 8,
        paddingHorizontal: 24,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: { color: '#fff', fontWeight: '900', fontSize: 16 },
});
