import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CommonActions } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { restaurants } from '../data/restaurants';
import type { RestaurantStackParamList } from '../navigator/stack/DynamicStackNavigator';

type Props = NativeStackScreenProps<RestaurantStackParamList, 'Cart'>;

export default function CartScreen({ navigation }: Props) {
    const { items, itemCount, total, clearCart } = useCart();
    const suggestions = restaurants.slice(0, 6);

    return (
        <View style={styles.container}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.restaurantId}
                ListHeaderComponent={
                    itemCount === 0 ? (
                        <View style={styles.header}>
                            <Text style={styles.title}>Add something tasty</Text>
                            <Text style={styles.empty}>Your cart is empty, but these dishes are ready to jump in.</Text>
                        </View>
                    ) : null
                }
                ListEmptyComponent={
                    <View style={styles.suggestionList}>
                        {suggestions.map((item) => (
                            <Pressable
                                key={item.id}
                                style={styles.item}
                                onPress={() =>
                                    navigation.navigate('RestaurantDetail', {
                                        id: item.id,
                                        restaurantName: item.name,
                                        price: item.price,
                                    })
                                }
                            >
                                <View style={styles.itemCopy}>
                                    <Text style={styles.itemName}>{item.featuredDish}</Text>
                                    <Text style={styles.itemMeta}>{item.name} - {item.deliveryTime}</Text>
                                </View>
                                <Text style={styles.itemTotal}>Rs {item.price}</Text>
                            </Pressable>
                        ))}
                    </View>
                }
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <View style={styles.itemCopy}>
                            <Text style={styles.itemName}>{item.restaurantName}</Text>
                            <Text style={styles.itemMeta}>Qty {item.quantity} - Rs {item.price} each</Text>
                        </View>
                        <Text style={styles.itemTotal}>Rs {item.price * item.quantity}</Text>
                    </View>
                )}
            />
            <View style={styles.footer}>
                <View>
                    <Text style={styles.totalLabel}>{itemCount} item(s)</Text>
                    <Text style={styles.total}>Rs {total}</Text>
                </View>
                <Pressable
                    style={[styles.button, itemCount === 0 && styles.disabled]}
                    disabled={itemCount === 0}
                    onPress={() => {
                        clearCart();
                        navigation.dispatch(
                            CommonActions.reset({
                                index: 0,
                                routes: [{ name: 'HomeList' }],
                            }),
                        );
                    }}
                >
                    <Ionicons name="checkmark-circle" color="#fff" size={18} />
                    <Text style={styles.buttonText}>Place order</Text>
                </Pressable>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7' },
    list: { padding: 20, gap: 12, flexGrow: 1 },
    header: { marginBottom: 6 },
    title: { color: '#1f2937', fontSize: 24, fontWeight: '900' },
    empty: { color: '#64748b', marginTop: 6, lineHeight: 21 },
    suggestionList: { gap: 12 },
    item: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    itemCopy: { flex: 1 },
    itemName: { color: '#1f2937', fontSize: 17, fontWeight: '900' },
    itemMeta: { color: '#64748b', marginTop: 4 },
    itemTotal: { color: '#0f766e', fontSize: 18, fontWeight: '900' },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#f0e3da',
        backgroundColor: '#fff',
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 14,
    },
    totalLabel: { color: '#64748b' },
    total: { color: '#1f2937', fontSize: 24, fontWeight: '900' },
    button: {
        backgroundColor: '#ff6b35',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 13,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    disabled: { opacity: 0.5 },
    buttonText: { color: '#fff', fontWeight: '900' },
});
