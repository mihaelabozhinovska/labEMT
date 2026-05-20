import { useState } from 'react';
import { Box, Card, CardContent, Button, TextField, Alert, CircularProgress } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login({ username, password });
            window.location.href = '/';
        } catch {
            setError('Invalid username or password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <Card elevation={4} sx={{ borderRadius: 4, width: '100%', maxWidth: 420 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                        <HotelIcon color="primary" sx={{ fontSize: 48, mb: 1 }} />
                        <Box component="span" sx={{ fontSize: '1.5rem', fontWeight: 700 }}>Sign In</Box>
                        <Box component="span" sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>Access BookingApp</Box>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <TextField
                            label="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            autoFocus
                            fullWidth
                        />
                        <TextField
                            label="Password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            fullWidth
                        />
                        <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>
                            {loading ? <CircularProgress size={22} color="inherit" /> : 'Login'}
                        </Button>
                    </Box>

                    <Box sx={{ textAlign: 'center', mt: 3 }}>
                        <Box component="span" sx={{ fontSize: '0.9rem' }}>Don't have an account? </Box>
                        <Button onClick={() => navigate('/register')} sx={{ p: 0, minWidth: 0, fontSize: '0.9rem' }}>
                            Register
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default LoginPage;