import { useParams } from 'react-router-dom';
import { Typography, Box } from '@mui/material';

const CountryDetails = () => {
    const { id } = useParams();

    return (
        <Box>
            <Typography variant="h4">Country Details</Typography>
            <Typography>ID: {id}</Typography>
        </Box>
    );
};

export default CountryDetails;