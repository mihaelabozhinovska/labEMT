import { useState } from 'react';
import {
    Box, Card, CardContent, TextField,
    Button, IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useHosts } from '../hooks/useHosts';
import { useAuth } from '../context/AuthContext';
import HostDialog from '../components/HostDialog';
import ConfirmDeleteDialog from '../components/ConfirmDeleteDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import type { Host } from '../types';
import type { HostPayload } from '../api/hostRepository';

const avatarColor = (id: number) => {
    const colors = ['#1565c0', '#6a1b9a', '#00838f', '#2e7d32', '#e65100', '#c62828'];
    return colors[id % colors.length];
};

const HostsPage = () => {
    const { hosts, loading, error, create, update, remove } = useHosts();
    const { user } = useAuth();
    const isAdmin = user?.role === 'ROLE_ADMIN';

    const [search, setSearch] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<Host | undefined>(undefined);
    const [deleteTarget, setDeleteTarget] = useState<Host | undefined>(undefined);

    if (loading) return <LoadingSpinner message="Loading hosts..." />;
    if (error) return <ErrorAlert message={error} />;

    const filtered = hosts.filter((h) =>
        `${h.name} ${h.surname}`.toLowerCase().includes(search.toLowerCase())
    );

    const handleSave = async (payload: HostPayload) => {
        if (editTarget) {
            await update(editTarget.id, payload);
        } else {
            await create(payload);
        }
        setEditTarget(undefined);
    };

    const handleEdit = (e: React.MouseEvent, host: Host) => {
        e.stopPropagation();
        setEditTarget(host);
        setDialogOpen(true);
    };

    const handleDeleteClick = (e: React.MouseEvent, host: Host) => {
        e.stopPropagation();
        setDeleteTarget(host);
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
                    Hosts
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
                {hosts.length} hosts registered
            </Box>

            <TextField
                placeholder="Search hosts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="small"
                sx={{ mb: 4, minWidth: 240 }}
            />

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, gap: 3 }}>
                {filtered.map((host) => (
                    <Card
                        key={host.id}
                        elevation={2}
                        sx={{ borderRadius: 3, transition: 'transform 0.15s', '&:hover': { transform: 'translateY(-4px)' } }}
                    >
                        <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                            <Box
                                sx={{
                                    width: 64, height: 64, borderRadius: '50%', mb: 2,
                                    backgroundColor: avatarColor(host.id),
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', fontSize: '1.4rem', fontWeight: 700,
                                }}
                            >
                                {host.name[0]}{host.surname[0]}
                            </Box>
                            <Box component="h3" sx={{ fontWeight: 600, m: 0 }}>
                                {host.name} {host.surname}
                            </Box>
                            <Box component="p" sx={{ color: 'text.secondary', fontSize: '0.8rem', m: 0 }}>
                                Country ID: {host.country_id}
                            </Box>
                            {isAdmin && (
                                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2, gap: 1 }}>
                                    <IconButton size="small" onClick={(e) => handleEdit(e, host)}>
                                        <EditIcon fontSize="small" />
                                    </IconButton>
                                    <IconButton size="small" color="error" onClick={(e) => handleDeleteClick(e, host)}>
                                        <DeleteIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </Box>

            <HostDialog
                open={dialogOpen}
                host={editTarget}
                onSave={handleSave}
                onClose={() => { setDialogOpen(false); setEditTarget(undefined); }}
            />

            <ConfirmDeleteDialog
                open={!!deleteTarget}
                title={`${deleteTarget?.name ?? ''} ${deleteTarget?.surname ?? ''}`}
                onConfirm={handleDeleteConfirm}
                onClose={() => setDeleteTarget(undefined)}
            />
        </Box>
    );
};

export default HostsPage;