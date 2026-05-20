import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import AccommodationsPage from './pages/AccommodationsPage';
import HostsPage from './pages/HostsPage';
import CountriesPage from './pages/CountriesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccommodationDetails from './pages/AccommodationDetails';
import HostDetails from './pages/HostDetails';
import CountryDetails from './pages/CountryDetails';
import AdminDashboardPage from './pages/AdminDashboardPage';

const theme = createTheme({
    palette: {
        primary: { main: '#1565c0' },
        secondary: { main: '#d81b60' },
        background: { default: '#f5f7fa' },
    },
});

const App = () => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route element={<Layout />}>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/accommodations" element={<ProtectedRoute><AccommodationsPage /></ProtectedRoute>} />
                        <Route path="/accommodations/:id" element={<ProtectedRoute><AccommodationDetails /></ProtectedRoute>} />
                        <Route path="/hosts" element={<ProtectedRoute><HostsPage /></ProtectedRoute>} />
                        <Route path="/hosts/:id" element={<ProtectedRoute><HostDetails /></ProtectedRoute>} />
                        <Route path="/countries" element={<ProtectedRoute><CountriesPage /></ProtectedRoute>} />
                        <Route path="/countries/:id" element={<ProtectedRoute><CountryDetails /></ProtectedRoute>} />
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute requiredRole="ROLE_ADMIN">
                                    <AdminDashboardPage />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    </ThemeProvider>
);

export default App;