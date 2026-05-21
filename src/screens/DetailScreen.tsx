import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { getRestaurantById } from '../data/restaurants';
import { useCart } from '../context/CartContext';
import type { RestaurantStackParamList } from '../navigator/stack/DynamicStackNavigator';

type Props = NativeStackScreenProps<RestaurantStackParamList, 'RestaurantDetail'>;

export default function DetailScreen({ navigation, route }: Props) {
    const restaurant = getRestaurantById(route.params?.id);
    const restaurantName = route.params?.restaurantName ?? restaurant.name;
    const price = route.params?.price ?? restaurant.price;
    const { addToCart } = useCart();

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <Image source={{ uri: restaurant.image }} style={styles.image} />
            <View style={styles.body}>
                <Text style={styles.cuisine}>{restaurant.cuisine}</Text>
                <Text style={styles.title}>{restaurantName}</Text>
                <View style={styles.row}>
                    <Info icon="star" label={`${restaurant.rating} rating`} />
                    <Info icon="time" label={restaurant.deliveryTime} />
                    <Info icon="cash" label={`Rs ${price}`} />
                </View>

                <Text style={styles.sectionTitle}>Recommended</Text>
                {restaurant.menuItems.map((dish, index) => (
                    <View key={dish} style={styles.dishCard}>
                        <View style={styles.dishCopy}>
                            <Text style={styles.dishName}>{dish}</Text>
                            <Text style={styles.dishMeta}>
                                {index === 0 ? `Passed from Home: ${restaurantName}` : `${restaurant.cuisine} favorite`}
                            </Text>
                        </View>
                        <Text style={styles.dishPrice}>Rs {price + index * 35}</Text>
                    </View>
                ))}

                <View style={styles.actions}>
                    <Pressable style={styles.secondaryButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" color="#ff6b35" size={18} />
                        <Text style={styles.secondaryText}>Back</Text>
                    </Pressable>
                    <Pressable
                        style={styles.primaryButton}
                        onPress={() => {
                            addToCart({ restaurantId: restaurant.id, restaurantName, price });
                            navigation.navigate('Cart');
                        }}
                    >
                        <Ionicons name="cart" color="#fff" size={18} />
                        <Text style={styles.primaryText}>Add to cart</Text>
                    </Pressable>
                </View>
            </View>
        </ScrollView>
    );
}

function Info({ icon, label }: { icon: keyof typeof Ionicons.glyphMap; label: string }) {
    return (
        <View style={styles.info}>
            <Ionicons name={icon} size={16} color="#ff6b35" />
            <Text style={styles.infoText}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7' },
    content: { paddingBottom: 28 },
    image: { width: '100%', height: 250 },
    body: { padding: 20 },
    cuisine: { color: '#ff6b35', fontWeight: '900', textTransform: 'uppercase' },
    title: { color: '#1f2937', fontSize: 30, fontWeight: '900', marginTop: 8 },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 16 },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#fff',
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 8,
    },
    infoText: { color: '#344256', fontWeight: '700' },
    sectionTitle: { color: '#1f2937', fontSize: 20, fontWeight: '900', marginTop: 28, marginBottom: 12 },
    dishCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: 12,
    },
    dishCopy: { flex: 1 },
    dishName: { color: '#1f2937', fontSize: 17, fontWeight: '900' },
    dishMeta: { color: '#64748b', marginTop: 6, lineHeight: 20 },
    dishPrice: { color: '#0f766e', fontWeight: '900', fontSize: 18 },
    actions: { flexDirection: 'row', gap: 12, marginTop: 12 },
    primaryButton: {
        flex: 1,
        backgroundColor: '#ff6b35',
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    primaryText: { color: '#fff', fontWeight: '900' },
    secondaryButton: {
        borderWidth: 1,
        borderColor: '#ff6b35',
        borderRadius: 8,
        paddingHorizontal: 16,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 6,
    },
    secondaryText: { color: '#ff6b35', fontWeight: '900' },
});
