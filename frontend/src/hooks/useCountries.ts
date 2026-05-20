import { useState, useEffect, useCallback } from 'react';
import { countryRepository, type CountryPayload } from '../api/countryRepository';
import type { Country } from '../types';

export const useCountries = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refetch = useCallback(() => {
        setLoading(true);
        setError(null);
        countryRepository.findAll()
            .then((data) => {
                setCountries(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message ?? 'Failed to fetch countries');
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        refetch();
    }, [refetch]);

    const create = useCallback(async (payload: CountryPayload) => {
        await countryRepository.create(payload);
        refetch();
    }, [refetch]);

    const update = useCallback(async (id: number, payload: CountryPayload) => {
        await countryRepository.update(id, payload);
        refetch();
    }, [refetch]);

    const remove = useCallback(async (id: number) => {
        await countryRepository.remove(id);
        refetch();
    }, [refetch]);

    return { countries, loading, error, refetch, create, update, remove };
};