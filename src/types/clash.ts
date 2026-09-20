export interface IconUrls {
    medium?: string;
    heroMedium?: string;
    evolutionMedium?: string;
}

export interface Card {
    id: number;
    name: string;
    maxLevel: number;
    maxEvolutionLevel?: number;
    elixirCost: number;
    iconUrls: IconUrls;
    rarity: string;
}

export interface CardsApiResponse {
    items: Card[];
}