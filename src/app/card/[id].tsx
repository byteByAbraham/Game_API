// src/app/card/[id].tsx
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCards } from '../../hooks/useCards';
import { COLORS, SIZES, SHADOWS } from '../../constants/theme';

const RARITY_TRANSLATIONS: Record<string, string> = {
  common: 'Común',
  rare: 'Rara',
  epic: 'Épica',
  legendary: 'Legendaria',
  champion: 'Campeón',
};

const RARITY_COLORS: Record<string, string> = {
  common: COLORS.common,
  rare: COLORS.rare,
  epic: COLORS.epic,
  legendary: COLORS.legendary,
  champion: COLORS.champion,
};

export default function CardDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { cards } = useCards();

  const card = cards.find((c) => c.id.toString() === id);

  if (!card) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Carta no encontrada</Text>
      </View>
    );
  }

  const rarityKey = card.rarity?.toLowerCase() || 'common';
  const translatedRarity = RARITY_TRANSLATIONS[rarityKey] || card.rarity;
  const rarityColor = RARITY_COLORS[rarityKey] || COLORS.common;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="heart-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.imageWrapper}>
        <View style={[styles.glowEffect, { backgroundColor: rarityColor }]} />
        <Image 
          source={{ uri: card.iconUrls?.heroMedium || card.iconUrls?.medium }} 
          style={styles.image} 
          resizeMode="contain"
        />
      </View>

      <View style={styles.infoSection}>
        <View style={styles.titleRow}>
          <Text style={styles.name}>{card.name}</Text>
          <View style={styles.elixirBadge}>
            <Text style={styles.elixirText}>{card.elixirCost}</Text>
          </View>
        </View>

        <View style={[styles.rarityBadge, { backgroundColor: rarityColor + '20', borderColor: rarityColor }]}>
          <Text style={[styles.rarityText, { color: rarityColor }]}>{translatedRarity}</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Ionicons name="arrow-up" size={24} color={COLORS.primary} />
            <Text style={styles.statLabel}>Nivel Máx</Text>
            <Text style={styles.statValue}>{card.maxLevel}</Text>
          </View>
          {card.maxEvolutionLevel && (
            <View style={styles.statBox}>
              <Ionicons name="star" size={24} color={COLORS.secondary} />
              <Text style={styles.statLabel}>Evolución</Text>
              <Text style={styles.statValue}>{card.maxEvolutionLevel}</Text>
            </View>
          )}
        </View>

        <Text style={styles.descriptionTitle}>Acerca de esta carta</Text>
        <Text style={styles.description}>
          Esta es una carta de rareza {translatedRarity.toLowerCase()}. Es ideal para estrategias que requieran un costo de elixir de {card.elixirCost}. 
          Aprovecha su nivel máximo de {card.maxLevel} para dominar la arena.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  errorText: {
    color: COLORS.white,
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SIZES.padding,
    paddingTop: SIZES.padding * 2,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 400,
    marginTop: SIZES.padding * 2,
  },
  glowEffect: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.3,
    ...SHADOWS.glow(COLORS.white),
  },
  image: {
    width: 280,
    height: 280,
    zIndex: 2,
  },
  infoSection: {
    paddingHorizontal: SIZES.padding,
    paddingBottom: SIZES.padding * 4,
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: SIZES.padding * 2,
    marginTop: -40,
    zIndex: 5,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.base,
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
  },
  elixirBadge: {
    backgroundColor: COLORS.elixir,
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow(COLORS.elixir),
  },
  elixirText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 18,
  },
  rarityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: SIZES.padding,
  },
  rarityText: {
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statsContainer: {
    flexDirection: 'row',
    marginBottom: SIZES.padding * 2,
  },
  statBox: {
    backgroundColor: COLORS.surface,
    padding: SIZES.padding,
    borderRadius: SIZES.radius,
    marginRight: SIZES.base * 2,
    alignItems: 'center',
    minWidth: 110,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: SIZES.base,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.white,
    marginTop: 4,
  },
  descriptionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: SIZES.base,
  },
  description: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 26,
  },
});