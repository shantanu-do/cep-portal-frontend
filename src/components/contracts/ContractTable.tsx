import { useState } from 'react';
import { Search, Filter, MoreHorizontal, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

export interface Contract {
    id: string;
    vendor: string;
    type: 'Fixed' | 'Variable' | 'Indexed';
    startDate: string;
    endDate: string;
    status: 'Active' | 'Expiring Soon' | 'Expired' | 'Pending';
    value: string;
}

const mockContracts: Contract[] = [
    { id: 'CTR-2023-001', vendor: 'GreenPower Energy', type: 'Fixed', startDate: '2023-01-01', endDate: '2025-12-31', status: 'Active', value: '$1.2M' },
    { id: 'CTR-2022-045', vendor: 'Texas Grid Co', type: 'Variable', startDate: '2022-06-01', endDate: '2024-05-31', status: 'Expiring Soon', value: '$850k' },
    { id: 'CTR-2024-112', vendor: 'SolarSolutions Inc', type: 'Indexed', startDate: '2024-01-01', endDate: '2026-01-01', status: 'Pending', value: '$2.1M' },
    { id: 'CTR-2021-099', vendor: 'Midwest Electric', type: 'Fixed', startDate: '2021-01-01', endDate: '2023-12-31', status: 'Expired', value: '$900k' },
    { id: 'CTR-2023-055', vendor: 'WindFarm Direct', type: 'Variable', startDate: '2023-03-15', endDate: '2025-03-14', status: 'Active', value: '$450k' },
];

interface ContractTableProps {
    onSelect: (contract: Contract) => void;
    selectedId?: string;
}

export default function ContractTable({ onSelect, selectedId }: ContractTableProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredContracts = mockContracts.filter(c =>
        c.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search contracts..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
                    <Filter className="w-4 h-4" />
                </button>
            </div>

            <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-gray-50 sticky top-0 z-10">
                        <tr>
                            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Vendor</th>
                            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">End Date</th>
                            <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Value</th>
                            <th className="px-6 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredContracts.map((contract) => (
                            <tr
                                key={contract.id}
                                onClick={() => onSelect(contract)}
                                className={clsx(
                                    "cursor-pointer transition-colors hover:bg-gray-50",
                                    selectedId === contract.id ? "bg-primary-50 ring-1 ring-inset ring-primary-500/20" : ""
                                )}
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                            <FileText className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{contract.vendor}</p>
                                            <p className="text-xs text-gray-500">{contract.id}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-sm text-gray-600">{contract.type}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={clsx("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium", {
                                        'bg-green-50 text-green-700': contract.status === 'Active',
                                        'bg-amber-50 text-amber-700': contract.status === 'Expiring Soon',
                                        'bg-red-50 text-red-700': contract.status === 'Expired',
                                        'bg-blue-50 text-blue-700': contract.status === 'Pending',
                                    })}>
                                        {contract.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                                        {contract.status === 'Expiring Soon' && <AlertTriangle className="w-3 h-3" />}
                                        {contract.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-sm text-gray-600">{contract.endDate}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className="text-sm font-medium text-gray-900">{contract.value}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-1 hover:bg-gray-200 rounded text-gray-400 hover:text-gray-600">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <span>Showing {filteredContracts.length} contracts</span>
                <div className="flex gap-2">
                    <button className="px-2 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
                    <button className="px-2 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Next</button>
                </div>
            </div>
        </div>
    );
}
