import { useEffect, useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, MenuItem, FormControlLabel, Checkbox, Box
} from '@mui/material';
import type { Accommodation } from '../types';
import type { AccommodationPayload } from '../api/accommodationRepository';

interface Props {
    open: boolean;
    accommodation?: Accommodation;
    onSave: (payload: AccommodationPayload) => void;
    onClose: () => void;
}

const CATEGORIES = ['HOUSE', 'APARTMENT', 'HOTEL', 'FLAT', 'ROOM', 'MOTEL'];
const CONDITIONS = ['GOOD', 'BAD'];

const empty: AccommodationPayload = {
    name: '',
    category: 'ROOM',
    hostId: 0,
    condition: 'GOOD',
    numRooms: 1,
    rented: false,
};

const AccommodationDialog = ({ open, accommodation, onSave, onClose }: Props) => {
    const [form, setForm] = useState<AccommodationPayload>(empty);

    useEffect(() => {
        if (accommodation) {
            setForm({
                name: accommodation.name,
                category: accommodation.category,
                hostId: accommodation.host_id,
                condition: accommodation.condition,
                numRooms: accommodation.numRooms,
                rented: accommodation.rented,
            });
        } else {
            setForm(empty);
        }
    }, [accommodation, open]);

    const handleChange = (field: keyof AccommodationPayload, value: unknown) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        onSave(form);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{accommodation ? 'Edit Accommodation' : 'Add Accommodation'}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField
                        label="Name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Category"
                        select
                        value={form.category}
                        onChange={(e) => handleChange('category', e.target.value)}
                        fullWidth
                    >
                        {CATEGORIES.map((c) => (
                            <MenuItem key={c} value={c}>{c}</MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        label="Host ID"
                        type="number"
                        value={form.hostId}
                        onChange={(e) => handleChange('hostId', Number(e.target.value))}
                        fullWidth
                    />
                    <TextField
                        label="Condition"
                        select
                        value={form.condition}
                        onChange={(e) => handleChange('condition', e.target.value)}
                        fullWidth
                    >
                        {CONDITIONS.map((c) => (
                            <MenuItem key={c} value={c}>{c}</MenuItem>
                        ))}
                    </TextField>
                    <TextField
                        label="Number of Rooms"
                        type="number"
                        value={form.numRooms}
                        onChange={(e) => handleChange('numRooms', Number(e.target.value))}
                        fullWidth
                    />
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={form.rented}
                                onChange={(e) => handleChange('rented', e.target.checked)}
                            />
                        }
                        label="Rented"
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={handleSubmit} variant="contained">Save</Button>
            </DialogActions>
        </Dialog>
    );
};

export default AccommodationDialog;