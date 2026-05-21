import React from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

const settings = [
    { title: 'Push notifications', meta: 'Order updates, offers, and reminders.', value: true },
    { title: 'SMS alerts', meta: 'Delivery partner and payment messages.', value: true },
    { title: 'Email receipts', meta: 'Send every bill to your inbox.', value: false },
    { title: 'Veg recommendations', meta: 'Show vegetarian picks first.', value: false },
    { title: 'Fast delivery mode', meta: 'Prioritize restaurants under 30 minutes.', value: true },
    { title: 'Dark app icon', meta: 'Use the alternate home screen icon.', value: false },
];

export default function SettingsScreen() {
    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Text style={styles.heading}>Settings</Text>
            {settings.map((setting) => (
                <View key={setting.title} style={styles.row}>
                    <View style={styles.copy}>
                        <Text style={styles.title}>{setting.title}</Text>
                        <Text style={styles.meta}>{setting.meta}</Text>
                    </View>
                    <Switch value={setting.value} trackColor={{ true: '#ffc4aa', false: '#d1d5db' }} thumbColor="#ff6b35" />
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7' },
    content: { padding: 20, gap: 12, paddingBottom: 28 },
    heading: { color: '#1f2937', fontSize: 28, fontWeight: '900', marginBottom: 4 },
    row: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    copy: { flex: 1 },
    title: { color: '#1f2937', fontSize: 17, fontWeight: '900' },
    meta: { color: '#64748b', marginTop: 4, lineHeight: 20 },
});
