import { useState } from 'react';
import ContractTable, { type Contract } from '../components/contracts/ContractTable';
import DetailPane from '../components/contracts/DetailPane';
import RenewalCalendar from '../components/contracts/RenewalCalendar';

export default function Contracts() {
    const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Contract Management</h1>
                    <p className="text-gray-500 mt-1">Manage tariffs, SLAs, and upcoming renewals across your portfolio.</p>
                </div>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 shadow-sm shadow-primary-500/20">
                    + New Contract
                </button>
            </div>

            <div className="flex-1 grid grid-cols-12 gap-6 min-h-0">
                <div className="col-span-12 lg:col-span-8 flex flex-col min-h-0">
                    <ContractTable
                        onSelect={setSelectedContract}
                        selectedId={selectedContract?.id}
                    />
                </div>
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 min-h-0 overflow-y-auto pr-1">
                    <div className="flex-1 min-h-[400px]">
                        <DetailPane
                            contract={selectedContract}
                            onClose={() => setSelectedContract(null)}
                        />
                    </div>
                    <div className="shrink-0">
                        <RenewalCalendar />
                    </div>
                </div>
            </div>
        </div>
    );
}
