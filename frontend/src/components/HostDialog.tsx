import { useEffect, useState } from 'react';
import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, TextField, Box
} from '@mui/material';
import type { Host } from '../types';
import type { HostPayload } from '../api/hostRepository';

interface Props {
    open: boolean;
    host?: Host;
    onSave: (payload: HostPayload) => void;
    onClose: () => void;
}

const empty: HostPayload = {
    name: '',
    surname: '',
    countryId: 0,
};

const HostDialog = ({ open, host, onSave, onClose }: Props) => {
    const [form, setForm] = useState<HostPayload>(empty);

    useEffect(() => {
        if (host) {
            setForm({
                name: host.name,
                surname: host.surname,
                countryId: host.country_id,
            });
        } else {
            setForm(empty);
        }
    }, [host, open]);

    const handleChange = (field: keyof HostPayload, value: unknown) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = () => {
        onSave(form);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>{host ? 'Edit Host' : 'Add Host'}</DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField
                        label="Name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Surname"
                        value={form.surname}
                        onChange={(e) => handleChange('surname', e.target.value)}
                        fullWidth
                    />
                    <TextField
                        label="Country ID"
                        type="number"
                        value={form.countryId}
                        onChange={(e) => handleChange('countryId', Number(e.target.value))}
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

export default HostDialog;