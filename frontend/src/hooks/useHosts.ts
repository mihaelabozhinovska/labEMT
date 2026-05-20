import { useState, useEffect, useCallback } from 'react';
import { hostRepository, type HostPayload } from '../api/hostRepository';
import type { Host } from '../types';

export const useHosts = () => {
    const [hosts, setHosts] = useState<Host[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refetch = useCallback(() => {
        setLoading(true);
        setError(null);
        hostRepository.findAll()
            .then((data) => {
                setHosts(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message ?? 'Failed to fetch hosts');
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    const create = useCallback(async (payload: HostPayload) => {
        await hostRepository.create(payload);
        refetch();
    }, [refetch]);

    const update = useCallback(async (id: number, payload: HostPayload) => {
        await hostRepository.update(id, payload);
        refetch();
    }, [refetch]);

    const remove = useCallback(async (id: number) => {
        await hostRepository.remove(id);
        refetch();
    }, [refetch]);

    return { hosts, loading, error, refetch, create, update, remove };
};