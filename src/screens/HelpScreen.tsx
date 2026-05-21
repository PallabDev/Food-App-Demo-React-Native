import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const helpItems = [
    { icon: 'bicycle-outline', title: 'Track a delivery', text: 'See live rider status and estimated arrival.' },
    { icon: 'card-outline', title: 'Payment issue', text: 'Check failed payments, refunds, and wallet balance.' },
    { icon: 'restaurant-outline', title: 'Missing item', text: 'Report missing dishes from a completed order.' },
    { icon: 'chatbubble-ellipses-outline', title: 'Chat support', text: 'Start a support conversation with the demo team.' },
    { icon: 'shield-checkmark-outline', title: 'Food safety', text: 'Review restaurant hygiene and packing standards.' },
    { icon: 'person-outline', title: 'Account help', text: 'Update phone, email, address, and login settings.' },
];

export default function HelpScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Help</Text>
                <Text style={styles.text}>Quick answers for delivery, payment, and account questions.</Text>
            </View>
            <FlatList
                data={helpItems}
                keyExtractor={(item) => item.title}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.icon}>
                            <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={22} color="#ff6b35" />
                        </View>
                        <View style={styles.copy}>
                            <Text style={styles.itemTitle}>{item.title}</Text>
                            <Text style={styles.itemText}>{item.text}</Text>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7' },
    header: { padding: 20, paddingBottom: 8 },
    title: { color: '#1f2937', fontSize: 28, fontWeight: '900' },
    text: { color: '#64748b', lineHeight: 22, marginTop: 8 },
    list: { padding: 20, paddingTop: 8, gap: 12, paddingBottom: 28 },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 16,
        flexDirection: 'row',
        gap: 12,
    },
    icon: {
        width: 42,
        height: 42,
        borderRadius: 8,
        backgroundColor: '#fff0e9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    copy: { flex: 1 },
    itemTitle: { color: '#1f2937', fontSize: 17, fontWeight: '900' },
    itemText: { color: '#64748b', marginTop: 4, lineHeight: 20 },
});
