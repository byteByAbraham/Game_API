// src/constants/theme.ts
export const COLORS = {
  primary: '#3B82F6', // Azul brillante
  secondary: '#FBBF24', // Dorado
  background: '#0F172A', // Azul muy oscuro (Fondo principal)
  surface: '#1E293B', // Fondo de tarjetas
  white: '#FFFFFF',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  border: '#334155',
  elixir: '#D946EF', // Color para el elixir
  // Colores de rareza
  common: '#94A3B8',
  rare: '#F59E0B',
  epic: '#A855F7',
  legendary: '#FCD34D',
  champion: '#EF4444',
};

export const SIZES = {
  base: 8,
  font: 14,
  radius: 16,
  padding: 24,
};

export const SHADOWS = {
  light: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  glow: (color: string) => ({
    shadowColor: color,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  }),
};