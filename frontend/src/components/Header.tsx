import { AppBar, Toolbar, Button, Box, Chip } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Accommodations', path: '/accommodations' },
    { label: 'Hosts', path: '/hosts' },
    { label: 'Countries', path: '/countries' },
];

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout, isAuthenticated } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <AppBar position="sticky" elevation={0}>
            <Toolbar sx={{ gap: 1 }}>
                <Box
                    sx={{ display: 'flex', alignItems: 'center', mr: 3, cursor: 'pointer' }}
                    onClick={() => navigate('/')}
                >
                    <HotelIcon sx={{ mr: 1 }} />
                    <Box component="span" sx={{ fontSize: '1.25rem', fontWeight: 700 }}>
                        BookingApp
                    </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 0.5, flexGrow: 1 }}>
                    {navLinks.map((link) => (
                        <Button
                            key={link.path}
                            color="inherit"
                            onClick={() => navigate(link.path)}
                            sx={{
                                fontWeight: location.pathname === link.path ? 700 : 400,
                                borderBottom:
                                    location.pathname === link.path
                                        ? '2px solid white'
                                        : '2px solid transparent',
                                borderRadius: 0,
                            }}
                        >
                            {link.label}
                        </Button>
                    ))}
                    {user?.role === 'ROLE_ADMIN' && (
                        <Button
                            color="inherit"
                            onClick={() => navigate('/admin')}
                            startIcon={<AdminPanelSettingsIcon />}
                            sx={{
                                fontWeight: location.pathname === '/admin' ? 700 : 400,
                                borderBottom: location.pathname === '/admin' ? '2px solid white' : '2px solid transparent',
                                borderRadius: 0,
                            }}
                        >
                            Admin
                        </Button>
                    )}
                </Box>

                {isAuthenticated && user ? (
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 1 }}>
                        <Chip
                            label={user.username}
                            size="small"
                            variant="outlined"
                            sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}
                        />
                        <Button
                            color="inherit"
                            variant="outlined"
                            size="small"
                            onClick={handleLogout}
                            sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
                        >
                            Logout
                        </Button>
                    </Box>
                ) : (
                    <Button
                        color="inherit"
                        variant="outlined"
                        size="small"
                        onClick={() => navigate('/login')}
                        sx={{ borderColor: 'rgba(255,255,255,0.5)' }}
                    >
                        Login
                    </Button>
                )}
            </Toolbar>
        </AppBar>
    );
};

export default Header;