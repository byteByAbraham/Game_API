import axios from 'axios';
import { CardsApiResponse } from '../types/clash';

const API_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6IjhmMTlmZTQzLTFjN2UtNDM4OS1iOTUzLWY5MTBjZjJkMTg5OSIsImlhdCI6MTc4OTg2NTA3MCwic3ViIjoiZGV2ZWxvcGVyL2E5ZWViYTMyLTgzY2ItNGU5OS04YTM2LTRhYjZlM2I2ZmJjMiIsInNjb3BlcyI6WyJyb3lhbGUiXSwibGltaXRzIjpbeyJ0aWVyIjoiZGV2ZWxvcGVyL3NpbHZlciIsInR5cGUiOiJ0aHJvdHRsaW5nIn0seyJjaWRycyI6WyIzOC4yMjUuNzQuMzgiXSwidHlwZSI6ImNsaWVudCJ9XX0.ASM_dX7Kwtk3a1qkbMPPDce7Kg0ywc4pV2R7YygxcR-_mznqFs0xscdtTSon053zp20IVyHHYBfWNdT7bTcPsg'

const clashApi = axios.create({
    baseURL: 'https://api.clashroyale.com/v1/',
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        Accept: 'application/json',
    },
});

export const getCards = async (): Promise<CardsApiResponse> => {
    try {
        const response = await clashApi.get<CardsApiResponse>('/cards');
        return response.data;
    } catch (error) {
        console.error('Error al obtener las tarjetas', error);
        throw error;
    }
};