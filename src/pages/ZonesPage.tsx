import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Zone {
    id: string;
    name: string;
    total_active_connections: number;
    avg_daily_hours_supplied: number;
}

interface PaginatedResponse {
    data: Zone[];
    total: number;
    page: number;
    limit: number;
}

export const Zones = () => {
    const [zones, setZones] = useState<Zone[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const fetchZones = async (page: number) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/api/zones?page=${page}&limit=${limit}`);
            const data: PaginatedResponse = await res.json();
            setZones(data.data || []);
            setTotal(data.total);
            setTotalPages(Math.ceil(data.total / limit));
            setCurrentPage(data.page);
        } catch (err) {
            console.error("Error fetching zones:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchZones(currentPage);
    }, [currentPage]);

    if (loading) return <div className="p-8 text-center">Loading zones...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-semibold">Supply Zones</h1>
                <div className="text-sm text-gray-500">
                    Total: {total} zones
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Active Connections</th>
                                <th className="px-6 py-3">Avg Daily Hours</th>
                            </tr>
                        </thead>
                        <tbody>
                            {zones.map((zone) => (
                                <tr key={zone.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{zone.name}</td>
                                    <td className="px-6 py-4">{zone.total_active_connections}</td>
                                    <td className="px-6 py-4">{zone.avg_daily_hours_supplied}h</td>
                                </tr>
                            ))}
                            {zones.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="px-6 py-4 text-center text-gray-500">No zones found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Page {currentPage} of {totalPages}
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </Button>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
// Generated comment for commit simulation
