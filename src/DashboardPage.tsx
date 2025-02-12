import { useState, useEffect } from 'react';
import { Users, Map, Droplet, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Stats {
    zones: number;
    meters: number;
    customers: number;
}

interface Zone {
    id: string;
    name: string;
    total_active_connections: number;
    avg_daily_hours_supplied: number;
}

interface Meter {
    id: string;
    serial_number: string;
    last_reading_value: string;
    last_reading_date: string;
}

interface Customer {
    id: string;
    name: string;
    account_number: string;
    connection_status: string;
    account_balance: number;
}

const StatCard = ({ title, value, icon: Icon, color }: { title: string, value: number, icon: any, color: string }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h3>
            </div>
            <div className={`p-3 rounded-full ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
        </div>
    </div>
);

export const Dashboard = () => {
    const [stats, setStats] = useState<Stats>({ zones: 0, meters: 0, customers: 0 });
    const [zones, setZones] = useState<Zone[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<{ zones: Zone[], meters: Meter[], customers: Customer[] } | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, zonesRes, customersRes] = await Promise.all([
                    fetch('http://localhost:8080/api/stats'),
                    fetch('http://localhost:8080/api/zones'),
                    fetch('http://localhost:8080/api/customers')
                ]);

                const statsData = await statsRes.json();
                const zonesData = await zonesRes.json();
                const customersData = await customersRes.json();

                console.log("zonesData", zonesData);

                setStats(statsData);
                setZones(zonesData.data || []);
                setCustomers(customersData.data || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) {
            setSearchResults(null);
            return;
        }

        try {
            const res = await fetch(`http://localhost:8080/api/search?q=${encodeURIComponent(searchQuery)}`);
            const data = await res.json();
            setSearchResults(data);
        } catch (error) {
            console.error("Error searching:", error);
        }
    };

    if (loading) {
        return <div className="p-8 text-center">Loading dashboard data...</div>;
    }

    return (
        <div className="space-y-8">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search zones, meters, customers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                </div>
                <Button type="submit">Search</Button>
                {searchResults && (
                    <Button type="button" variant="ghost" onClick={() => { setSearchQuery(''); setSearchResults(null); }}>
                        Clear
                    </Button>
                )}
            </form>

            {searchResults ? (
                <div className="space-y-8">
                    <h2 className="text-xl font-semibold">Search Results</h2>

                    {/* Zones Results */}
                    {searchResults.zones.length > 0 && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                                <h3 className="font-medium">Zones ({searchResults.zones.length})</h3>
                            </div>
                            <div className="p-4">
                                <ul className="space-y-2">
                                    {searchResults.zones.map(zone => (
                                        <li key={zone.id} className="flex justify-between items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                                            <span>{zone.name}</span>
                                            <span className="text-sm text-gray-500">{zone.total_active_connections} connections</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    {/* Meters Results */}
                    {searchResults.meters.length > 0 && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                                <h3 className="font-medium">Meters ({searchResults.meters.length})</h3>
                            </div>
                            <div className="p-4">
                                <ul className="space-y-2">
                                    {searchResults.meters.map(meter => (
                                        <li key={meter.id} className="flex justify-between items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                                            <span>{meter.serial_number}</span>
                                            <span className="text-sm text-gray-500">Reading: {meter.last_reading_value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    {/* Customers Results */}
                    {searchResults.customers.length > 0 && (
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                                <h3 className="font-medium">Customers ({searchResults.customers.length})</h3>
                            </div>
                            <div className="p-4">
                                <ul className="space-y-2">
                                    {searchResults.customers.map(customer => (
                                        <li key={customer.id} className="flex justify-between items-center p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded">
                                            <div>
                                                <div className="font-medium">{customer.name}</div>
                                                <div className="text-xs text-gray-500">{customer.account_number}</div>
                                            </div>
                                            <span className={`px-2 py-1 rounded-full text-xs ${customer.connection_status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {customer.connection_status}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    {searchResults.zones.length === 0 && searchResults.meters.length === 0 && searchResults.customers.length === 0 && (
                        <div className="text-center py-8 text-gray-500">No results found.</div>
                    )}
                </div>
            ) : (
                <>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard title="Total Zones" value={stats.zones} icon={Map} color="bg-blue-500" />
                        <StatCard title="Active Meters" value={stats.meters} icon={Droplet} color="bg-cyan-500" />
                        <StatCard title="Total Customers" value={stats.customers} icon={Users} color="bg-indigo-500" />
                    </div>

                    {/* Data Tables */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Zones Table */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Supply Zones</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th className="px-6 py-3">Name</th>
                                            <th className="px-6 py-3">Connections</th>
                                            <th className="px-6 py-3">Avg Hours</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {zones.slice(0, 5).map((zone) => (
                                            <tr key={zone.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{zone.name}</td>
                                                <td className="px-6 py-4">{zone.total_active_connections}</td>
                                                <td className="px-6 py-4">{zone.avg_daily_hours_supplied}h</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Recent Customers Table */}
                        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Customers</h3>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th className="px-6 py-3">Name</th>
                                            <th className="px-6 py-3">Account</th>
                                            <th className="px-6 py-3">Status</th>
                                            <th className="px-6 py-3">Balance</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {customers.slice(0, 5).map((customer) => (
                                            <tr key={customer.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{customer.name}</td>
                                                <td className="px-6 py-4">{customer.account_number}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs ${customer.connection_status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                        {customer.connection_status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">${customer.account_balance.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};
