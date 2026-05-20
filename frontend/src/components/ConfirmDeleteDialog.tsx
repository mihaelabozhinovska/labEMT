import {
    Dialog, DialogTitle, DialogContent, DialogActions,
    Button, Typography
} from '@mui/material';

interface Props {
    open: boolean;
    title: string;
    onConfirm: () => void;
    onClose: () => void;
}

const ConfirmDeleteDialog = ({ open, title, onConfirm, onClose }: Props) => (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
            <Typography>Are you sure you want to delete <strong>{title}</strong>?</Typography>
        </DialogContent>
        <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
            <Button onClick={onConfirm} color="error" variant="contained">Delete</Button>
        </DialogActions>
    </Dialog>
);

export default ConfirmDeleteDialog;