import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

interface Customer {
    id: string;
    name: string;
    account_number: string;
    connection_status: string;
    account_balance: number;
    contact_phone: string;
}

interface PaginatedResponse {
    data: Customer[];
    total: number;
    page: number;
    limit: number;
}

export const Customers = () => {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const limit = 10;

    const fetchCustomers = async (page: number) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8080/api/customers?page=${page}&limit=${limit}`);
            const data: PaginatedResponse = await res.json();
            setCustomers(data.data || []);
            setTotal(data.total);
            setTotalPages(Math.ceil(data.total / limit));
            setCurrentPage(data.page);
        } catch (err) {
            console.error("Error fetching customers:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers(currentPage);
    }, [currentPage]);

    const toggleCustomerStatus = async (id: string, currentStatus: string) => {
        const newStatus = currentStatus === 'active' ? 'inactive' : 'active';

        try {
            const res = await fetch(`http://localhost:8080/api/customers/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                // Refresh the current page
                fetchCustomers(currentPage);
            } else {
                console.error('Failed to update customer status');
            }
        } catch (err) {
            console.error('Error updating customer status:', err);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading customers...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-semibold">Customers</h1>
                <div className="text-sm text-gray-500">
                    Total: {total} customers
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Account #</th>
                                <th className="px-6 py-3">Phone</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Balance</th>
                                <th className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.map((customer) => (
                                <tr key={customer.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{customer.name}</td>
                                    <td className="px-6 py-4">{customer.account_number}</td>
                                    <td className="px-6 py-4">{customer.contact_phone}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs ${customer.connection_status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {customer.connection_status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">${customer.account_balance.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <Button
                                            size="sm"
                                            variant={customer.connection_status === 'active' ? 'destructive' : 'default'}
                                            onClick={() => toggleCustomerStatus(customer.id, customer.connection_status)}
                                        >
                                            {customer.connection_status === 'active' ? 'Deactivate' : 'Activate'}
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {customers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">No customers found.</td>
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
