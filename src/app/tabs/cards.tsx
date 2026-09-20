// src/app/tabs/cards.tsx
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCards } from '../../hooks/useCards';
import { CardItem } from '../../components/CardItem';
import { SearchBar } from '../../components/SearchBar';
import { Loading } from '../../components/Loading';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';

const RARITIES_FILTER = [
  { label: 'Todas', value: 'all' },
  { label: 'Común', value: 'common' },
  { label: 'Rara', value: 'rare' },
  { label: 'Épica', value: 'epic' },
  { label: 'Legendaria', value: 'legendary' },
];

export default function CardsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { cards, loading, error } = useCards();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRarity, setSelectedRarity] = useState(params.filter as string || 'all');

  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRarity = selectedRarity === 'all' || card.rarity?.toLowerCase() === selectedRarity;
      return matchesSearch && matchesRarity;
    });
  }, [cards, searchQuery, selectedRarity]);

  if (loading) return <Loading />;
  
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.errorSubtext}>Revisa tu token o conexión a internet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Todas las Cartas</Text>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      </View>

      <View style={styles.filtersContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={RARITIES_FILTER}
          keyExtractor={(item) => item.value}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedRarity === item.value && styles.filterChipActive
              ]}
              onPress={() => setSelectedRarity(item.value)}
            >
              <Text style={[
                styles.filterText,
                selectedRarity === item.value && styles.filterTextActive
              ]}>{item.label}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredCards}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <CardItem 
            card={item} 
            onPress={() => router.push(`/card/${item.id}`)} 
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No se encontraron cartas.</Text>
            <Text style={styles.emptySubtext}>Intenta cambiar el filtro o la búsqueda.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: SIZES.padding * 2,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: SIZES.padding,
  },
  header: {
    paddingHorizontal: SIZES.padding,
    marginBottom: SIZES.base * 2,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.base * 2,
  },
  filtersContainer: {
    paddingLeft: SIZES.padding,
    marginBottom: SIZES.base * 2,
  },
  filterChip: {
    paddingHorizontal: SIZES.padding,
    paddingVertical: SIZES.base,
    borderRadius: SIZES.radius * 2,
    backgroundColor: COLORS.surface,
    marginRight: SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    ...SHADOWS.glow(COLORS.primary),
  },
  filterText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  filterTextActive: {
    color: COLORS.white,
  },
  listContent: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding * 4,
  },
  row: {
    justifyContent: 'space-between',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorSubtext: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginTop: SIZES.base,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: SIZES.padding * 4,
  },
  emptyText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptySubtext: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: SIZES.base,
  },
});