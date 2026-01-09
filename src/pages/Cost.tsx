import { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Cost() {
    const [usageAdj, setUsageAdj] = useState(0);
    const [rateAdj, setRateAdj] = useState(0);

    // Simple forecast calculation
    const baseCost = 482500;
    const projectedCost = baseCost * (1 + usageAdj / 100) * (1 + rateAdj / 100);
    const difference = projectedCost - baseCost;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Cost Management</h1>
                    <p className="text-gray-500 mt-1">Financial tracking, forecasting, and budget analysis.</p>
                </div>
                <div className="flex gap-2">
                    <select className="bg-white border border-gray-200 rounded-lg text-sm px-3 py-2">
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                    </select>
                    <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">Download Report</button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Cost Breakdown Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-gray-900">Cost Breakdown by Category</h3>
                        <div className="flex gap-2 text-sm">
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-primary-500 rounded-sm"></div> Base Rate</span>
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-primary-300 rounded-sm"></div> Demand Charges</span>
                            <span className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-300 rounded-sm"></div> Taxes/Fees</span>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <Bar
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    x: { stacked: true, grid: { display: false } },
                                    y: { stacked: true, beginAtZero: true }
                                }
                            }}
                            data={{
                                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                                datasets: [
                                    { label: 'Base Rate', data: [120, 130, 125, 140, 150, 160], backgroundColor: '#0ea5e9' },
                                    { label: 'Demand Charges', data: [40, 45, 42, 50, 55, 60], backgroundColor: '#7dd3fc' },
                                    { label: 'Taxes/Fees', data: [10, 12, 11, 13, 15, 16], backgroundColor: '#cbd5e1' },
                                ]
                            }}
                        />
                    </div>
                </div>

                {/* Budget vs Actual Gauge/Tracker */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-6">Budget vs Actual (YTD)</h3>

                    <div className="relative pt-4 pb-8 flex flex-col items-center">
                        <div className="w-48 h-24 bg-gray-100 rounded-t-full overflow-hidden relative">
                            <div className="absolute bottom-0 left-0 w-full h-full bg-green-500 origin-bottom transform rotate-[-30deg]" style={{ transform: 'rotate(-45deg)' }}></div>
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-white rounded-t-full flex items-end justify-center pb-2">
                                <span className="text-2xl font-bold text-gray-900">92%</span>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">of annual budget utilized</p>
                    </div>

                    <div className="space-y-4 mt-2">
                        <div className="flex justify-between text-sm border-b border-gray-50 pb-2">
                            <span className="text-gray-500">Total Budget</span>
                            <span className="font-medium text-gray-900">$2,400,000</span>
                        </div>
                        <div className="flex justify-between text-sm border-b border-gray-50 pb-2">
                            <span className="text-gray-500">Spend YTD</span>
                            <span className="font-medium text-gray-900">$2,208,000</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Projected Variance</span>
                            <span className="font-bold text-red-500">+$45,000 (Over)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Forecasting Tool */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-6">
                    <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                        <RefreshCcw className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">Cost Forecaster & "What-If" Analysis</h3>
                        <p className="text-xs text-gray-500">Adjust parameters to simulate future scenarios.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Controls */}
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-medium text-gray-700">Usage Adjustment</label>
                                <span className="text-sm font-bold text-primary-600">{usageAdj > 0 ? '+' : ''}{usageAdj}%</span>
                            </div>
                            <input
                                type="range" min="-50" max="50" step="5" value={usageAdj} onChange={(e) => setUsageAdj(parseInt(e.target.value))}
                                className="w-full accent-primary-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <p className="text-xs text-gray-400 mt-1">Simulate efficiency gains or production ramps.</p>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-medium text-gray-700">Rate Change</label>
                                <span className="text-sm font-bold text-primary-600">{rateAdj > 0 ? '+' : ''}{rateAdj}%</span>
                            </div>
                            <input
                                type="range" min="-20" max="50" step="5" value={rateAdj} onChange={(e) => setRateAdj(parseInt(e.target.value))}
                                className="w-full accent-primary-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                            />
                            <p className="text-xs text-gray-400 mt-1">Factor in expected tariff hikes or market volatility.</p>
                        </div>
                    </div>

                    {/* Results Card */}
                    <div className="md:col-span-2 bg-gray-50 rounded-xl p-6 border border-gray-200 flex flex-col justify-center">
                        <div className="grid grid-cols-3 gap-6 text-center divide-x divide-gray-200">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Current Monthly Cost</p>
                                <p className="text-xl font-bold text-gray-900">${baseCost.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Projected Cost</p>
                                <p className="text-2xl font-bold text-primary-600">${projectedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Estimated Impact</p>
                                <div className={`flex items-center justify-center gap-1 font-bold ${difference > 0 ? 'text-red-500' : 'text-green-500'}`}>
                                    {difference > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                                    ${Math.abs(difference).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
