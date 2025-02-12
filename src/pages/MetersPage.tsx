import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Meter {
    id: string;
    serial_number: string;
    last_reading_value: string;
    last_reading_date: string;
    deleted_at?: string | null;
}

interface PaginatedResponse {
    data: Meter[];
    total: number;
    page: number;
    limit: number;
}

export const Meters = () => {
    const [meters, setMeters] = useState<Meter[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const fetchMeters = async (page: number) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/api/meters?page=${page}&limit=${limit}`);
            const data: PaginatedResponse = await res.json();
            setMeters(data.data || []);
            setTotal(data.total);
            setTotalPages(Math.ceil(data.total / limit));
            setCurrentPage(data.page);
        } catch (err) {
            console.error("Error fetching meters:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMeters(currentPage);
    }, [currentPage]);

    const toggleMeterStatus = async (id: string, isActive: boolean) => {
        try {
            const res = await fetch(`http://localhost:8080/api/meters/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ active: !isActive }),
            });

            if (res.ok) {
                // Refresh the current page
                fetchMeters(currentPage);
            } else {
                console.error('Failed to update meter status');
            }
        } catch (err) {
            console.error('Error updating meter status:', err);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading meters...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-semibold">Meters (Assets)</h1>
                <div className="text-sm text-gray-500">
                    Total: {total} meters
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th className="px-6 py-3">Serial Number</th>
                                <th className="px-6 py-3">Last Reading</th>
                                <th className="px-6 py-3">Last Reading Date</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {meters.map((meter) => {
                                const isActive = !meter.deleted_at;
                                return (
                                    <tr key={meter.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                        <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{meter.serial_number}</td>
                                        <td className="px-6 py-4">{meter.last_reading_value}</td>
                                        <td className="px-6 py-4">{new Date(meter.last_reading_date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs ${isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                {isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Button
                                                size="sm"
                                                variant={isActive ? 'destructive' : 'default'}
                                                onClick={() => toggleMeterStatus(meter.id, isActive)}
                                            >
                                                {isActive ? 'Deactivate' : 'Activate'}
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                            {meters.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-4 text-center text-gray-500">No meters found.</td>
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
// Generated comment for commit simulation
