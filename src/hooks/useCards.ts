// src/hooks/useCards.ts
import { useState, useEffect } from 'react';
import { getCards } from '../services/api';
import { Card } from '../types/clash';

export const useCards = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        setLoading(true);
        const data = await getCards();
        setCards(data.items);
        setError(null);
      } catch (err) {
        setError('Hubo un error al cargar las cartas. Revisa tu token o conexión.');
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  return { cards, loading, error };
};