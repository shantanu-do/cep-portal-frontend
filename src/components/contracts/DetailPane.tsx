import type { Contract } from './ContractTable';
import { Download, Share2, Calendar, DollarSign, Zap, FileText } from 'lucide-react';

interface DetailPaneProps {
    contract: Contract | null;
    onClose: () => void;
}

export default function DetailPane({ contract, onClose: _ }: DetailPaneProps) {
    if (!contract) {
        return (
            <div className="h-full bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center p-8 text-center">
                <div>
                    <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto flex items-center justify-center text-gray-400 mb-4">
                        <FileText className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">No Contract Selected</h3>
                    <p className="text-sm text-gray-500 mt-1">Select a contract from the list to view details.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full bg-white border border-gray-200 rounded-xl flex flex-col overflow-hidden shadow-lg">
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-primary-50/50">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-primary-600 bg-primary-100 px-2 py-0.5 rounded">{contract.type}</span>
                        <span className="text-xs text-gray-500">{contract.id}</span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{contract.vendor}</h2>
                </div>
                <div className="flex gap-2">
                    <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600" title="Download PDF">
                        <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600" title="Share">
                        <Share2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center gap-2 text-gray-500 mb-2">
                            <Calendar className="w-4 h-4" />
                            <span className="text-xs font-medium uppercase">Duration</span>
                        </div>
                        <p className="font-semibold text-gray-900 text-sm">{contract.startDate} - {contract.endDate}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center gap-2 text-gray-500 mb-2">
                            <DollarSign className="w-4 h-4" />
                            <span className="text-xs font-medium uppercase">Total Value</span>
                        </div>
                        <p className="font-semibold text-gray-900 text-sm">{contract.value}</p>
                    </div>
                </div>

                {/* AI Summary */}
                <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                    <h4 className="flex items-center gap-2 text-sm font-bold text-purple-900 mb-2">
                        <Zap className="w-4 h-4 fill-purple-900" /> AI Summary
                    </h4>
                    <p className="text-sm text-purple-800 leading-relaxed">
                        This fixed-rate contract includes a Green Energy clause mandating 30% renewable sourcing.
                        Price is locked at $0.08/kWh. Renewal discussions should begin <span className="font-bold">6 months prior</span>
                        to expiration to secure similar rates.
                    </p>
                </div>

                {/* Clauses & Terms */}
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Key Terms & Clauses</h3>
                    <ul className="space-y-3">
                        <li className="flex gap-3 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0"></div>
                            <span className="text-gray-600"><strong>Early Termination:</strong> 5% penalty of remaining contract value.</span>
                        </li>
                        <li className="flex gap-3 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0"></div>
                            <span className="text-gray-600"><strong>Volume Tolerance:</strong> +/- 10% of estimated annual usage.</span>
                        </li>
                        <li className="flex gap-3 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 shrink-0"></div>
                            <span className="text-gray-600"><strong>Payment Terms:</strong> Net 30 days from invoice receipt.</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="p-4 border-t border-gray-200 bg-gray-50">
                <button className="w-full py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-sm">
                    Initiate Renewal
                </button>
            </div>
        </div>
    );
}
