import React, { useMemo, useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { restaurants } from '../data/restaurants';

const popularSearches = ['Pizza', 'Biryani', 'Sushi', 'Pasta', 'Burgers', 'Tacos'];

export default function SearchScreen() {
    const [query, setQuery] = useState('');
    const normalizedQuery = query.trim().toLowerCase();

    const results = useMemo(() => {
        if (!normalizedQuery) {
            return restaurants;
        }

        return restaurants.filter((restaurant) => {
            const haystack = [
                restaurant.name,
                restaurant.cuisine,
                restaurant.featuredDish,
                ...restaurant.menuItems,
            ].join(' ').toLowerCase();

            return haystack.includes(normalizedQuery);
        });
    }, [normalizedQuery]);

    return (
        <View style={styles.container}>
            <View style={styles.searchBox}>
                <Ionicons name="search" size={20} color="#64748b" />
                <TextInput
                    placeholder="Search restaurants or dishes"
                    style={styles.input}
                    placeholderTextColor="#94a3b8"
                    value={query}
                    onChangeText={setQuery}
                />
            </View>

            <Text style={styles.title}>Popular searches</Text>
            <View style={styles.chipRow}>
                {popularSearches.map((search) => (
                    <Pressable key={search} style={styles.chip} onPress={() => setQuery(search)}>
                        <Text style={styles.chipText}>{search}</Text>
                    </Pressable>
                ))}
            </View>

            <Text style={styles.title}>Restaurants and dishes</Text>
            <FlatList
                data={results}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.results}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={
                    <View style={styles.emptyWrap}>
                        <Text style={styles.emptyTitle}>Try these instead</Text>
                        {restaurants.slice(0, 6).map((item) => (
                            <Text key={item.id} style={styles.emptyItem}>{item.featuredDish}</Text>
                        ))}
                    </View>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <View style={styles.cardBody}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.meta}>{item.cuisine} - {item.deliveryTime}</Text>
                            <Text style={styles.dish}>{item.featuredDish}</Text>
                        </View>
                        <View style={styles.rating}>
                            <Ionicons name="star" size={13} color="#ffb703" />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fffaf7', padding: 20, paddingTop: 64 },
    searchBox: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        paddingHorizontal: 14,
        height: 52,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    input: { flex: 1, color: '#1f2937', fontSize: 16 },
    title: { color: '#1f2937', fontSize: 22, fontWeight: '900', marginTop: 28 },
    chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 12 },
    chip: {
        backgroundColor: '#fff',
        borderRadius: 999,
        borderWidth: 1,
        borderColor: '#f0e3da',
        paddingHorizontal: 14,
        paddingVertical: 9,
    },
    chipText: { color: '#ff6b35', fontWeight: '800' },
    results: { gap: 12, paddingTop: 12, paddingBottom: 28 },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    image: { width: 70, height: 70, borderRadius: 8 },
    cardBody: { flex: 1 },
    name: { color: '#1f2937', fontSize: 16, fontWeight: '900' },
    meta: { color: '#64748b', marginTop: 4 },
    dish: { color: '#0f766e', fontWeight: '800', marginTop: 5 },
    rating: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    ratingText: { color: '#1f2937', fontWeight: '900' },
    emptyWrap: {
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#f0e3da',
        padding: 16,
        gap: 8,
    },
    emptyTitle: { color: '#1f2937', fontSize: 17, fontWeight: '900' },
    emptyItem: { color: '#64748b', lineHeight: 21 },
});
