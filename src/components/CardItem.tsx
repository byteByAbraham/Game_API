import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../types/clash';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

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

interface CardItemProps {
  card: Card;
  onPress: () => void;
}

export const CardItem: React.FC<CardItemProps> = ({ card, onPress }) => {
  const rarityKey = card.rarity?.toLowerCase() || 'common';
  const translatedRarity = RARITY_TRANSLATIONS[rarityKey] || card.rarity;
  const rarityColor = RARITY_COLORS[rarityKey] || COLORS.common;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.wrapper}>
      <LinearGradient
        colors={[rarityColor + '40', COLORS.surface]}
        style={[styles.container, { borderColor: rarityColor }]}
      >
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: card.iconUrls?.medium || 'https://via.placeholder.com/150' }} 
            style={styles.image} 
            resizeMode="contain"
          />
        </View>
        
        <View style={styles.infoContainer}>
          <Text style={styles.name} numberOfLines={1}>{card.name}</Text>
          <View style={[styles.rarityBadge, { backgroundColor: rarityColor + '20' }]}>
            <Text style={[styles.rarityText, { color: rarityColor }]}>{translatedRarity}</Text>
          </View>
          
          <View style={styles.bottomRow}>
            <View style={styles.elixirBadge}>
              <Text style={styles.elixirText}>{card.elixirCost}</Text>
            </View>
            <Text style={styles.level}>Nvl {card.maxLevel}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: '48%',
    marginBottom: SIZES.base * 2,
  },
  container: {
    borderRadius: SIZES.radius,
    padding: SIZES.base,
    borderWidth: 1,
    ...SHADOWS.light,
  },
 imageContainer: {
  backgroundColor: 'rgba(0,0,0,0.2)',
  borderRadius: SIZES.radius,
  padding: 0,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: SIZES.base,
  height: 200,
},
  image: {
  width: '100%',
  height: '100%',
  resizeMode: 'contain',
},
  infoContainer: {
    paddingHorizontal: SIZES.base / 2,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 4,
  },
  rarityBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 8,
  },
  rarityText: {
    fontSize: 10.5,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  elixirBadge: {
    backgroundColor: COLORS.elixir,
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  elixirText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 12,
  },
  level: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
});