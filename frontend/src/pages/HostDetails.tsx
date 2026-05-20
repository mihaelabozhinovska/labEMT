import { useParams } from 'react-router-dom';
import { Typography, Box } from '@mui/material';

const HostDetails = () => {
    const { id } = useParams();

    return (
        <Box>
            <Typography variant="h4">Host Details</Typography>
            <Typography>ID: {id}</Typography>
        </Box>
    );
};

export default HostDetails;