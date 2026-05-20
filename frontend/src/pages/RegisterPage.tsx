import { useState } from 'react';
import { Box, Card, CardContent, Button, TextField, Alert, CircularProgress } from '@mui/material';
import HotelIcon from '@mui/icons-material/Hotel';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (password !== confirm) {
            setError('Passwords do not match.');
            return;
        }
        setLoading(true);
        try {
            await register({ username, password });
            navigate('/');
        } catch {
            setError('Registration failed. Username may already exist.');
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
                        <Box component="span" sx={{ fontSize: '1.5rem', fontWeight: 700 }}>Create Account</Box>
                        <Box component="span" sx={{ color: 'text.secondary', fontSize: '0.9rem' }}>Join BookingApp today</Box>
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
                        <TextField
                            label="Confirm Password"
                            type="password"
                            value={confirm}
                            onChange={(e) => setConfirm(e.target.value)}
                            required
                            fullWidth
                        />
                        <Button type="submit" variant="contained" size="large" fullWidth disabled={loading}>
                            {loading ? <CircularProgress size={22} color="inherit" /> : 'Register'}
                        </Button>
                    </Box>

                    <Box sx={{ textAlign: 'center', mt: 3 }}>
                        <Box component="span" sx={{ fontSize: '0.9rem' }}>Already have an account? </Box>
                        <Button onClick={() => navigate('/login')} sx={{ p: 0, minWidth: 0, fontSize: '0.9rem' }}>
                            Login
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default RegisterPage;