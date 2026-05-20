import { useState, useEffect, useCallback } from 'react';
import { accommodationRepository, type AccommodationPayload } from '../api/accommodationRepository';
import type { Accommodation, Condition } from '../types';

export const useAccommodations = (conditionFilter: Condition | 'ALL' = 'ALL') => {
    const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refetch = useCallback(() => {
        setLoading(true);
        setError(null);
        accommodationRepository.findAll(conditionFilter)
            .then((data) => {
                setAccommodations(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message ?? 'Failed to fetch accommodations');
                setLoading(false);
            });
    }, [conditionFilter]);

    useEffect(() => {
        refetch();
    }, [refetch]);

    const create = useCallback(async (payload: AccommodationPayload) => {
        await accommodationRepository.create(payload);
        refetch();
    }, [refetch]);

    const update = useCallback(async (id: number, payload: AccommodationPayload) => {
        await accommodationRepository.update(id, payload);
        refetch();
    }, [refetch]);

    const remove = useCallback(async (id: number) => {
        await accommodationRepository.remove(id);
        refetch();
    }, [refetch]);

    return { accommodations, loading, error, refetch, create, update, remove };
};