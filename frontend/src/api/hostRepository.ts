import apiClient from './apiClient';
import type { Host } from '../types';

export interface HostPayload {
    name: string;
    surname: string;
    countryId: number;
}

export const hostRepository = {
    findAll: async (): Promise<Host[]> => {
        const response = await apiClient.get<Host[]>('/hosts');
        return response.data;
    },

    findById: async (id: number): Promise<Host> => {
        const response = await apiClient.get<Host>(`/hosts/${id}`);
        return response.data;
    },

    create: async (payload: HostPayload): Promise<Host> => {
        const response = await apiClient.post<Host>('/hosts/add', payload);
        return response.data;
    },

    update: async (id: number, payload: HostPayload): Promise<Host> => {
        const response = await apiClient.put<Host>(`/hosts/edit/${id}`, payload);
        return response.data;
    },

    remove: async (id: number): Promise<void> => {
        await apiClient.delete(`/hosts/delete/${id}`);
    },
};