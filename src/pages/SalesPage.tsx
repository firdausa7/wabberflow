import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Sale {
    id: string;
    customer_id: string;
    meter_id: string;
    amount: number;
    volume: number;
    transaction_date: string;
    payment_method: string;
    status: string;
    customer_name: string;
    meter_serial: string;
}

interface PaginatedResponse {
    data: Sale[];
    total: number;
    page: number;
    limit: number;
}

export const Sales = () => {
    const [sales, setSales] = useState<Sale[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const fetchSales = async (page: number) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/api/sales?page=${page}&limit=${limit}`);
            const data: PaginatedResponse = await res.json();
            setSales(data.data || []);
            setTotal(data.total);
            setTotalPages(Math.ceil(data.total / limit));
            setCurrentPage(data.page);
        } catch (err) {
            console.error("Error fetching sales:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSales(currentPage);
    }, [currentPage]);

    if (loading) return <div className="p-8 text-center">Loading sales...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-semibold">Sales</h1>
                <div className="text-sm text-gray-500">
                    Total: {total} transactions
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3">Customer</th>
                                <th className="px-6 py-3">Meter Serial</th>
                                <th className="px-6 py-3">Volume (m³)</th>
                                <th className="px-6 py-3">Amount</th>
                                <th className="px-6 py-3">Payment Method</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sales.map((sale) => (
                                <tr key={sale.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4">{new Date(sale.transaction_date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{sale.customer_name}</td>
                                    <td className="px-6 py-4">{sale.meter_serial}</td>
                                    <td className="px-6 py-4">{sale.volume.toFixed(2)}</td>
                                    <td className="px-6 py-4">${sale.amount.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className="capitalize">{sale.payment_method}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs ${sale.status === 'completed'
                                                ? 'bg-green-100 text-green-800'
                                                : sale.status === 'pending'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                            {sale.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {sales.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-6 py-4 text-center text-gray-500">No sales found.</td>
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
// Generated comment for commit simulation
