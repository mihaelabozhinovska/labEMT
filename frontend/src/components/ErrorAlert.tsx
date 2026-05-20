import { Alert, Box } from '@mui/material';

interface Props {
    message: string;
}

const ErrorAlert = ({ message }: Props) => (
    <Box sx={{ py: 4 }}>
        <Alert severity="error">{message}</Alert>
    </Box>
);

export default ErrorAlert;