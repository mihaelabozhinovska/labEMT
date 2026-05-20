import { Box, Button, Card, CardContent } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import PeopleIcon from '@mui/icons-material/People';
import PublicIcon from '@mui/icons-material/Public';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const features = [
    { icon: <HotelIcon fontSize="large" color="primary" />, title: 'Accommodations', path: '/accommodations', color: '#e3f2fd' },
    { icon: <PeopleIcon fontSize="large" color="secondary" />, title: 'Hosts', path: '/hosts', color: '#fce4ec' },
    { icon: <PublicIcon fontSize="large" sx={{ color: 'success.main' }} />, title: 'Countries', path: '/countries', color: '#e8f5e9' },
];

const HomePage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <Box>
            <Box sx={{
                background: 'linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)',
                color: 'white', borderRadius: 4, p: { xs: 4, md: 8 }, mb: 6, textAlign: 'center',
            }}>
                <HotelIcon sx={{ fontSize: 64, mb: 2 }} />
                <Box component="h1" sx={{ fontSize: '2rem', fontWeight: 700, mb: 2, mt: 0 }}>
                    Welcome to BookingApp
                </Box>
                <Box component="p" sx={{ mb: 3, opacity: 0.9 }}>
                    Hello, {user?.username}! Discover accommodations, hosts and destinations.
                </Box>
                <Button variant="contained" color="secondary" size="large" onClick={() => navigate('/accommodations')}>
                    Browse Accommodations
                </Button>
            </Box>

            <Box component="h2" sx={{ fontSize: '1.5rem', fontWeight: 600, mb: 3 }}>
                Explore the App
            </Box>

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
                {features.map((f) => (
                    <Card
                        key={f.title}
                        elevation={2}
                        sx={{ borderRadius: 3, cursor: 'pointer', transition: 'transform 0.15s', '&:hover': { transform: 'translateY(-4px)' } }}
                        onClick={() => navigate(f.path)}
                    >
                        <CardContent sx={{ p: 4, backgroundColor: f.color }}>
                            <Box sx={{ mb: 2 }}>{f.icon}</Box>
                            <Box component="h3" sx={{ fontWeight: 600, mt: 0, mb: 1 }}>{f.title}</Box>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Box>
    );
};

export default HomePage;