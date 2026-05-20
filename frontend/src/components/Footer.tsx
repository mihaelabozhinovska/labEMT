import { Box, Button } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import { useNavigate } from 'react-router-dom';

const Footer = () => {
    const navigate = useNavigate();

    return (
        <Box
            component="footer"
            sx={{
                mt: 'auto',
                py: 3,
                px: 4,
                backgroundColor: 'grey.900',
                color: 'grey.400',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1,
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <HotelIcon fontSize="small" />
                <Box component="span" sx={{ color: 'white', fontWeight: 600 }}>
                    BookingApp
                </Box>
            </Box>

            <Box component="span" sx={{ fontSize: '0.75rem' }}>
                © {new Date().getFullYear()} BookingApp — FINKI EMT Lab Project
            </Box>

            <Box sx={{ display: 'flex', gap: 2 }}>
                {['/', '/accommodations', '/hosts', '/countries'].map((path) => (
                    <Button
                        key={path}
                        onClick={() => navigate(path)}
                        sx={{ color: 'grey.400', fontSize: '0.75rem', p: 0, minWidth: 0 }}
                    >
                        {path === '/' ? 'Home' : path.replace('/', '').charAt(0).toUpperCase() + path.slice(2)}
                    </Button>
                ))}
            </Box>
        </Box>
    );
};

export default Footer;