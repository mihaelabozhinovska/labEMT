import { useEffect, useState } from 'react';
import {
    Box, Card, CardContent, Typography, Chip, Avatar,
    Skeleton, Alert, Divider
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PersonIcon from '@mui/icons-material/Person';
import HotelIcon from '@mui/icons-material/Hotel';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import apiClient from '../api/apiClient';

interface PopularHost {
    hostId: number;
    hostName: string;
    hostSurname: string;
    rentCount: number;
}

interface PopularAccommodation {
    accommodationName: string;
    rentCount: number;
}

const MEDAL_COLORS = ['#FFD700', '#C0C0C0', '#CD7F32'];

const AdminDashboardPage = () => {
    const [hosts, setHosts] = useState<PopularHost[]>([]);
    const [accommodations, setAccommodations] = useState<PopularAccommodation[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                setLoading(true);
                const [hostsRes, accRes] = await Promise.all([
                    apiClient.get<PopularHost[]>('/hosts/popular?limit=5'),
                    apiClient.get<PopularAccommodation[]>('/accommodations/popular?limit=5'),
                ]);
                setHosts(hostsRes.data);
                setAccommodations(accRes.data);
            } catch {
                setError('Failed to load statistics. Make sure you are connected to the backend.');
            } finally {
                setLoading(false);
            }
        };
        void fetchStats();
    }, []);

    const maxHostRents = hosts[0]?.rentCount || 1;
    const maxAccRents = accommodations[0]?.rentCount || 1;

    return (
        <Box>
            <Box sx={{
                background: 'linear-gradient(135deg, #0d47a1 0%, #1976d2 60%, #42a5f5 100%)',
                borderRadius: 4,
                p: { xs: 4, md: 6 },
                mb: 5,
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: 3,
            }}>
                <Box sx={{
                    background: 'rgba(255,255,255,0.15)',
                    borderRadius: '50%',
                    p: 2,
                    display: 'flex',
                }}>
                    <EmojiEventsIcon sx={{ fontSize: 48 }} />
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
                        Admin Dashboard
                    </Typography>
                    <Typography variant="body1" sx={{ opacity: 0.85 }}>
                        Popularity statistics — top hosts and accommodations by rent count
                    </Typography>
                </Box>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>{error}</Alert>
            )}

            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, gap: 4 }}>

                {/* Popular Hosts */}
                <Card elevation={3} sx={{ borderRadius: 3 }}>
                    <CardContent sx={{ p: 0 }}>
                        <Box sx={{
                            px: 3, pt: 3, pb: 2,
                            display: 'flex', alignItems: 'center', gap: 1.5,
                            borderBottom: '1px solid', borderColor: 'divider',
                        }}>
                            <Box sx={{
                                background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)',
                                borderRadius: 2, p: 1, display: 'flex',
                            }}>
                                <PersonIcon color="primary" />
                            </Box>
                            <Box>
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Top Hosts</Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Ranked by total rentals
                                </Typography>
                            </Box>
                            <Chip
                                icon={<TrendingUpIcon />}
                                label="Top 5"
                                size="small"
                                color="primary"
                                variant="outlined"
                                sx={{ ml: 'auto' }}
                            />
                        </Box>

                        <Box sx={{ p: 2 }}>
                            {loading
                                ? Array.from({ length: 5 }).map((_: unknown, i: number) => (
                                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5 }}>
                                        <Skeleton variant="circular" width={40} height={40} />
                                        <Box sx={{ flex: 1 }}>
                                            <Skeleton width="60%" height={20} />
                                            <Skeleton width="40%" height={14} />
                                        </Box>
                                    </Box>
                                ))
                                : hosts.length === 0
                                    ? <Typography color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>No data available</Typography>
                                    : hosts.map((host, index) => (
                                        <Box key={host.hostId}>
                                            <Box sx={{
                                                display: 'flex', alignItems: 'center', gap: 2,
                                                py: 1.5, px: 1, borderRadius: 2,
                                                transition: 'background 0.15s',
                                                '&:hover': { background: '#f5f7fa' },
                                            }}>
                                                <Box sx={{
                                                    width: 32, height: 32, borderRadius: '50%',
                                                    background: index < 3 ? MEDAL_COLORS[index] : '#e0e0e0',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    flexShrink: 0,
                                                    boxShadow: index < 3 ? `0 2px 8px ${MEDAL_COLORS[index]}66` : 'none',
                                                }}>
                                                    {index < 3
                                                        ? <StarIcon sx={{ fontSize: 16, color: index === 0 ? '#7a5c00' : '#fff' }} />
                                                        : <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>{index + 1}</Typography>
                                                    }
                                                </Box>

                                                <Avatar sx={{
                                                    bgcolor: `hsl(${host.hostId * 47}, 60%, 50%)`,
                                                    width: 40, height: 40, fontSize: '0.9rem', fontWeight: 700,
                                                }}>
                                                    {host.hostName[0]}{host.hostSurname[0]}
                                                </Avatar>

                                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                                    <Typography sx={{ fontWeight: 600 }} noWrap>
                                                        {host.hostName} {host.hostSurname}
                                                    </Typography>
                                                    <Box sx={{ flex: 1, height: 4, borderRadius: 2, background: '#e0e0e0', overflow: 'hidden', mt: 0.5 }}>
                                                        <Box sx={{
                                                            width: `${(host.rentCount / maxHostRents) * 100}%`,
                                                            height: '100%', borderRadius: 2,
                                                            background: index < 3
                                                                ? `linear-gradient(90deg, ${MEDAL_COLORS[index]}, ${MEDAL_COLORS[index]}aa)`
                                                                : 'linear-gradient(90deg, #1976d2, #42a5f5)',
                                                        }} />
                                                    </Box>
                                                </Box>

                                                <Chip
                                                    label={`${host.rentCount} rents`}
                                                    size="small"
                                                    sx={{
                                                        fontWeight: 700,
                                                        background: index === 0 ? '#fff8e1' : '#f5f5f5',
                                                        color: index === 0 ? '#e65100' : 'text.primary',
                                                        border: index === 0 ? '1px solid #ffcc02' : 'none',
                                                    }}
                                                />
                                            </Box>
                                            {index < hosts.length - 1 && <Divider sx={{ opacity: 0.4 }} />}
                                        </Box>
                                    ))
                            }
                        </Box>
                    </CardContent>
                </Card>

                {/* Popular Accommodations */}
                <Card elevation={3} sx={{ borderRadius: 3 }}>
                    <CardContent sx={{ p: 0 }}>
                        <Box sx={{
                            px: 3, pt: 3, pb: 2,
                            display: 'flex', alignItems: 'center', gap: 1.5,
                            borderBottom: '1px solid', borderColor: 'divider',
                        }}>
                            <Box sx={{
                                background: 'linear-gradient(135deg, #fce4ec, #f8bbd9)',
                                borderRadius: 2, p: 1, display: 'flex',
                            }}>
                                <HotelIcon color="secondary" />
                            </Box>
                            <Box>
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Top Accommodations</Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Ranked by total rentals
                                </Typography>
                            </Box>
                            <Chip
                                icon={<TrendingUpIcon />}
                                label="Top 5"
                                size="small"
                                color="secondary"
                                variant="outlined"
                                sx={{ ml: 'auto' }}
                            />
                        </Box>

                        <Box sx={{ p: 2 }}>
                            {loading
                                ? Array.from({ length: 5 }).map((_: unknown, i: number) => (
                                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5 }}>
                                        <Skeleton variant="circular" width={40} height={40} />
                                        <Box sx={{ flex: 1 }}>
                                            <Skeleton width="60%" height={20} />
                                            <Skeleton width="40%" height={14} />
                                        </Box>
                                    </Box>
                                ))
                                : accommodations.length === 0
                                    ? <Typography color="text.secondary" sx={{ p: 2, textAlign: 'center' }}>No data available</Typography>
                                    : accommodations.map((acc, index) => (
                                        <Box key={acc.accommodationName}>
                                            <Box sx={{
                                                display: 'flex', alignItems: 'center', gap: 2,
                                                py: 1.5, px: 1, borderRadius: 2,
                                                transition: 'background 0.15s',
                                                '&:hover': { background: '#f5f7fa' },
                                            }}>
                                                <Box sx={{
                                                    width: 32, height: 32, borderRadius: '50%',
                                                    background: index < 3 ? MEDAL_COLORS[index] : '#e0e0e0',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    flexShrink: 0,
                                                    boxShadow: index < 3 ? `0 2px 8px ${MEDAL_COLORS[index]}66` : 'none',
                                                }}>
                                                    {index < 3
                                                        ? <StarIcon sx={{ fontSize: 16, color: index === 0 ? '#7a5c00' : '#fff' }} />
                                                        : <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>{index + 1}</Typography>
                                                    }
                                                </Box>

                                                <Avatar sx={{
                                                    bgcolor: `hsl(${index * 60 + 200}, 55%, 55%)`,
                                                    width: 40, height: 40,
                                                }}>
                                                    <HotelIcon sx={{ fontSize: 20 }} />
                                                </Avatar>

                                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                                    <Typography sx={{ fontWeight: 600 }} noWrap>
                                                        {acc.accommodationName}
                                                    </Typography>
                                                    <Box sx={{ flex: 1, height: 4, borderRadius: 2, background: '#e0e0e0', overflow: 'hidden', mt: 0.5 }}>
                                                        <Box sx={{
                                                            width: `${(acc.rentCount / maxAccRents) * 100}%`,
                                                            height: '100%', borderRadius: 2,
                                                            background: index < 3
                                                                ? `linear-gradient(90deg, ${MEDAL_COLORS[index]}, ${MEDAL_COLORS[index]}aa)`
                                                                : 'linear-gradient(90deg, #d81b60, #f06292)',
                                                        }} />
                                                    </Box>
                                                </Box>

                                                <Chip
                                                    label={`${acc.rentCount} rents`}
                                                    size="small"
                                                    sx={{
                                                        fontWeight: 700,
                                                        background: index === 0 ? '#fff8e1' : '#f5f5f5',
                                                        color: index === 0 ? '#e65100' : 'text.primary',
                                                        border: index === 0 ? '1px solid #ffcc02' : 'none',
                                                    }}
                                                />
                                            </Box>
                                            {index < accommodations.length - 1 && <Divider sx={{ opacity: 0.4 }} />}
                                        </Box>
                                    ))
                            }
                        </Box>
                    </CardContent>
                </Card>

            </Box>
        </Box>
    );
};

export default AdminDashboardPage;