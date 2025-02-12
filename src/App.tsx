import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Dashboard } from './DashboardPage';
import { Zones } from './pages/ZonesPage';
import { Meters } from './pages/MetersPage';
import { Customers } from './pages/CustomersPage';
import { SettingsPage } from './pages/SettingsPage';


const App = () => {
    const [theme, setTheme] = useState(() => {
        const storedTheme = localStorage.getItem('theme');
        return storedTheme || 'light';
    });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    return (
        <Router>
            <div className={theme === 'dark' ? 'dark' : ''} style={{ fontFamily: 'Inter, sans-serif' }}>
                {/* Header Component */}
                <Header setTheme={setTheme} theme={theme} />

                {/* Main Content Area */}
                <main className="container mx-auto max-w-7xl p-8 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-[calc(100vh-4rem)] transition-colors">
                    <Routes>
                        <Route path="/" element={
                            <>
                                <div className="mb-8">
                                    <h1 className="text-3xl font-semibold mb-2">Dashboard Overview</h1>
                                    <p className="text-gray-500 dark:text-gray-400">Welcome back, Jane Doe. Here's what's happening with your water network.</p>
                                </div>
                                <Dashboard />
                            </>
                        } />
                        <Route path="/zones" element={<Zones />} />
                        <Route path="/meters" element={<Meters />} />
                        <Route path="/customers" element={<Customers />} />
                        <Route path="/settings" element={<SettingsPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
};

export default App;

// Generated comment for commit simulation
// Generated comment for commit simulation
// Generated comment for commit simulation
