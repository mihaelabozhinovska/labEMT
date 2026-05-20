import { useEffect, useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, Box
} from '@mui/material';
import type { Country } from '../types';
import type { CountryPayload } from '../api/countryRepository';

interface Props {
    open: boolean;
    country?: Country;
    onSave: (payload: CountryPayload) => void;
    onClose: () => void;
}

const empty: CountryPayload = {
    name: '',
    continent: '',
};

const CountryDialog = ({ open, country, onSave, onClose }: Props) => {
    const [form, setForm] = useState<CountryPayload>(empty);

    useEffect(() => {
        if (country) {
            const { id, ...rest } = country;
            void id;
            setForm(rest);
        } else {
            setForm(empty);
        }
    }, [country, open]);

    const handleChange = (field: keyof CountryPayload, value: unknown) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        onSave(form);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{country ? 'Edit Country' : 'Add Country'}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField
                        label="Name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Continent"
                        value={form.continent}
                        onChange={(e) => handleChange('continent', e.target.value)}
                        fullWidth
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

export default CountryDialog;