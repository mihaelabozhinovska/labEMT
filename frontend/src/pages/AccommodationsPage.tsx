import { useState } from 'react';
import {
    Box, Card, CardContent, Chip, TextField,
    ToggleButton, ToggleButtonGroup, Button, IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAccommodations } from '../hooks/useAccommodations';
import { useAuth } from '../context/AuthContext';
import AccommodationDialog from '../components/AccommodationDialog';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import type { Accommodation, Condition } from '../types';
import type { AccommodationPayload } from '../api/accommodationRepository';

type ConditionFilter = Condition | 'ALL';

const AccommodationsPage = () => {
    const [conditionFilter, setConditionFilter] = useState<ConditionFilter>('ALL');
    const { accommodations, loading, error, create, update, remove } = useAccommodations(conditionFilter);
    const { user } = useAuth();
    const isAdmin = user?.role === 'ROLE_ADMIN';

    const [search, setSearch] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<Accommodation | undefined>(undefined);
    const [deleteTarget, setDeleteTarget] = useState<Accommodation | undefined>(undefined);

    if (loading) return <LoadingSpinner message="Loading accommodations..." />;
    if (error) return <ErrorAlert message={error} />;

    const filtered = accommodations.filter((a) =>
        a.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleConditionChange = (_: React.MouseEvent<HTMLElement>, value: ConditionFilter | null) => {
        if (value !== null) setConditionFilter(value);
    };

    const handleSave = async (payload: AccommodationPayload) => {
        if (editTarget) {
            await update(editTarget.id, payload);
        } else {
            await create(payload);
        }
        setEditTarget(undefined);
    };

    const handleEdit = (e: React.MouseEvent, acc: Accommodation) => {
        e.stopPropagation();
        setEditTarget(acc);
        setDialogOpen(true);
    };

    const handleDeleteClick = (e: React.MouseEvent, acc: Accommodation) => {
        e.stopPropagation();
        setDeleteTarget(acc);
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
                    Accommodations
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
                {accommodations.length} total accommodations
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center', mb: 4 }}>
                <TextField
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    size="small"
                    sx={{ minWidth: 240 }}
                />
                <ToggleButtonGroup
                    value={conditionFilter}
                    exclusive
                    onChange={handleConditionChange}
                    size="small"
                >
                    <ToggleButton value="ALL">All</ToggleButton>
                    <ToggleButton value="GOOD">Good</ToggleButton>
                    <ToggleButton value="BAD">Bad</ToggleButton>
                </ToggleButtonGroup>
            </Box>

            {filtered.length === 0 ? (
                <Box sx={{ color: 'text.secondary', mt: 4, textAlign: 'center' }}>
                    No accommodations found.
                </Box>
            ) : (
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
                    {filtered.map((acc) => (
                        <Card
                            key={acc.id}
                            elevation={2}
                            sx={{ borderRadius: 3, transition: 'transform 0.15s', '&:hover': { transform: 'translateY(-4px)' } }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                                    <Box component="h3" sx={{ fontWeight: 600, m: 0 }}>
                                        {acc.name}
                                    </Box>
                                    <Chip
                                        label={acc.rented ? 'Rented' : 'Available'}
                                        color={acc.rented ? 'error' : 'success'}
                                        size="small"
                                    />
                                </Box>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Chip label={acc.category.replace(/_/g, ' ')} size="small" variant="outlined" />
                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                        <Chip label={acc.condition} size="small" variant="outlined" />
                                        <Chip label={`${acc.numRooms} rooms`} size="small" variant="outlined" />
                                    </Box>
                                </Box>
                                {isAdmin && (
                                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2, gap: 1 }}>
                                        <IconButton size="small" onClick={(e) => handleEdit(e, acc)}>
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" color="error" onClick={(e) => handleDeleteClick(e, acc)}>
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Box>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            )}

            <AccommodationDialog
                open={dialogOpen}
                accommodation={editTarget}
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

export default AccommodationsPage;