import apiClient from './apiClient';
import type { Accommodation, Condition } from '../types';

export interface AccommodationPayload {
    name: string;
    category: string;
    hostId: number;
    condition: string;
    numRooms: number;
    rented: boolean;
}

export const accommodationRepository = {
    findAll: async (condition?: Condition | 'ALL'): Promise<Accommodation[]> => {
        if (!condition || condition === 'ALL') {
            const response = await apiClient.get<Accommodation[]>('/accommodations');
            return response.data;
        }
        const response = await apiClient.get<{ content: Accommodation[] }>('/accommodations/search', {
            params: { condition, size: 1000 },
        });
        return response.data.content;
    },

    findById: async (id: number): Promise<Accommodation> => {
        const response = await apiClient.get<Accommodation>(`/accommodations/${id}`);
        return response.data;
    },

    create: async (payload: AccommodationPayload): Promise<Accommodation> => {
        const response = await apiClient.post<Accommodation>('/accommodations/add', payload);
        return response.data;
    },

    update: async (id: number, payload: AccommodationPayload): Promise<Accommodation> => {
        const response = await apiClient.put<Accommodation>(`/accommodations/edit/${id}`, payload);
        return response.data;
    },

    remove: async (id: number): Promise<void> => {
        await apiClient.delete(`/accommodations/delete/${id}`);
    },
};