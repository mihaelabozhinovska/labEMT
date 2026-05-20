import { useState } from 'react';
import {
    Box, Card, CardContent, Chip, TextField,
    Button, IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useCountries } from '../hooks/useCountries';
import { useAuth } from '../context/AuthContext';
import CountryDialog from '../components/CountryDialog';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import type { Country } from '../types';
import type { CountryPayload } from '../api/countryRepository';

const CountriesPage = () => {
    const { countries, loading, error, create, update, remove } = useCountries();
    const { user } = useAuth();
    const isAdmin = user?.role === 'ROLE_ADMIN';

    const [search, setSearch] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<Country | undefined>(undefined);
    const [deleteTarget, setDeleteTarget] = useState<Country | undefined>(undefined);

    if (loading) return <LoadingSpinner message="Loading countries..." />;
    if (error) return <ErrorAlert message={error} />;

    const filtered = countries.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSave = async (payload: CountryPayload) => {
        if (editTarget) {
            await update(editTarget.id, payload);
        } else {
            await create(payload);
        }
        setEditTarget(undefined);
    };

    const handleEdit = (e: React.MouseEvent, country: Country) => {
        e.stopPropagation();
        setEditTarget(country);
        setDialogOpen(true);
    };

    const handleDeleteClick = (e: React.MouseEvent, country: Country) => {
        e.stopPropagation();
        setDeleteTarget(country);
    };

    const handleDeleteConfirm = async () => {
        if (deleteTarget) {
            await remove(deleteTarget.id);
            setDeleteTarget(undefined);
        }
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Box component="h1" sx={{ fontSize: '2rem', fontWeight: 700, m: 0 }}>
                    Countries
                </Box>
                {isAdmin && (
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => { setEditTarget(undefined); setDialogOpen(true); }}
                    >
                        Add
                    </Button>
                )}
            </Box>

            <Box component="p" sx={{ color: 'text.secondary', mb: 3 }}>
                {countries.length} countries available
            </Box>

            <TextField
                placeholder="Search countries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="small"
                sx={{ mb: 4, minWidth: 240 }}
            />

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 3 }}>
                {filtered.map((country) => (
                    <Card
                        key={country.id}
                        elevation={2}
                        sx={{ borderRadius: 3, transition: 'transform 0.15s', '&:hover': { transform: 'translateY(-4px)' } }}
                    >
                        <CardContent sx={{ p: 3 }}>
                            <Box component="h3" sx={{ fontWeight: 600, m: 0, mb: 1 }}>
                                {country.name}
                            </Box>
                            <Chip label={country.continent} size="small" color="primary" />
                            {isAdmin && (
                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, gap: 1 }}>
                                    <IconButton size="small" onClick={(e) => handleEdit(e, country)}>
                                        <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" color="error" onClick={(e) => handleDeleteClick(e, country)}>
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <CountryDialog
                open={dialogOpen}
                country={editTarget}
                onSave={handleSave}
                onClose={() => { setDialogOpen(false); setEditTarget(undefined); }}
            />

            <ConfirmDeleteDialog
                open={!!deleteTarget}
                title={deleteTarget?.name ?? ''}
                onConfirm={handleDeleteConfirm}
                onClose={() => setDeleteTarget(undefined)}
            />
        </Box>
    );
};

export default CountriesPage;