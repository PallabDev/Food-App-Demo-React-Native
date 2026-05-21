import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

const demoOrders = [
    { id: 'ORD-1048', restaurant: 'Biryani Box', items: 'Dum chicken biryani, Mirchi salan', status: 'Delivered', total: 428 },
    { id: 'ORD-1047', restaurant: 'Green Garden', items: 'Avocado quinoa salad, Protein smoothie', status: 'Delivered', total: 516 },
    { id: 'ORD-1046', restaurant: 'Burger Barn', items: 'Smoky cheeseburger, Loaded fries', status: 'Preparing', total: 347 },
    { id: 'ORD-1045', restaurant: 'Sushi Social', items: 'Salmon maki platter, Miso soup', status: 'Delivered', total: 598 },
    { id: 'ORD-1044', restaurant: 'Taco Town', items: 'Chipotle chicken tacos, Churros', status: 'On the way', total: 308 },
    { id: 'ORD-1043', restaurant: 'Wok Street', items: 'Schezwan noodle bowl, Spring rolls', status: 'Delivered', total: 366 },
];

export default function OrdersScreen() {
    const { itemCount, total } = useCart();

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>My Orders</Text>
                <Text style={styles.text}>
                    {itemCount > 0
                        ? `${itemCount} cart item waiting for checkout - Rs ${total}`
                        : 'Recent demo orders and live order states.'}
                </Text>
            </View>

            <FlatList
                data={demoOrders}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.iconWrap}>
                            <Ionicons name="receipt-outline" size={22} color="#ff6b35" />
                        </View>
                        <View style={styles.cardBody}>
                            <Text style={styles.orderId}>{item.id}</Text>
                            <Text style={styles.restaurant}>{item.restaurant}</Text>
                            <Text style={styles.items}>{item.items}</Text>
                        </View>
                        <View style={styles.summary}>
                            <Text style={styles.status}>{item.status}</Text>
                            <Text style={styles.total}>Rs {item.total}</Text>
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
    text: { color: '#64748b', marginTop: 8, lineHeight: 21 },
    list: { padding: 20, paddingTop: 8, gap: 12, paddingBottom: 28 },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconWrap: {
        width: 44,
        height: 44,
        borderRadius: 8,
        backgroundColor: '#fff0e9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardBody: { flex: 1 },
    orderId: { color: '#64748b', fontWeight: '800', fontSize: 12 },
    restaurant: { color: '#1f2937', fontSize: 16, fontWeight: '900', marginTop: 3 },
    items: { color: '#64748b', marginTop: 4, lineHeight: 19 },
    summary: { alignItems: 'flex-end', gap: 6 },
    status: { color: '#ff6b35', fontWeight: '900', fontSize: 12 },
    total: { color: '#0f766e', fontWeight: '900' },
});
