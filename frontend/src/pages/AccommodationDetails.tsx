import { useParams } from 'react-router-dom';
import { Typography, Box } from '@mui/material';

const AccommodationDetails = () => {
    const { id } = useParams();

    return (
        <Box>
            <Typography variant="h4">Accommodation Details</Typography>
            <Typography>ID: {id}</Typography>
        </Box>
    );
};

export default AccommodationDetails;