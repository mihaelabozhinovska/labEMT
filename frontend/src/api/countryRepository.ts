import apiClient from './apiClient';
import type { Country } from '../types';

export type CountryPayload = Omit<Country, 'id'>;

export const countryRepository = {
    findAll: async (): Promise<Country[]> => {
        const response = await apiClient.get<Country[]>('/countries');
        return response.data;
    },

    findById: async (id: number): Promise<Country> => {
        const response = await apiClient.get<Country>(`/countries/${id}`);
        return response.data;
    },

    create: async (payload: CountryPayload): Promise<Country> => {
        const response = await apiClient.post<Country>('/countries/add', payload);
        return response.data;
    },

    update: async (id: number, payload: CountryPayload): Promise<Country> => {
        const response = await apiClient.put<Country>(`/countries/edit/${id}`, payload);
        return response.data;
    },

    remove: async (id: number): Promise<void> => {
        await apiClient.delete(`/countries/delete/${id}`);
    },
};