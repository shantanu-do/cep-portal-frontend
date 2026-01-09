import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Leaf, Award, Target, Download, Globe } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function ESG() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">ESG Monitoring</h1>
                    <p className="text-gray-500 mt-1">Track emissions, sustainability scores, and environmental impact.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-700">
                    <Download className="w-4 h-4" /> Export Report for Auditors
                </button>
            </div>

            {/* Top Cards - ESG Scorecards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg shadow-green-200">
                    <div className="flex justify-between items-start mb-4">
                        <p className="font-medium text-green-100">Overall ESG Score</p>
                        <Award className="w-5 h-5 text-green-200" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-4xl font-bold">88</h2>
                        <span className="text-sm font-medium text-green-100">/ 100</span>
                    </div>
                    <p className="text-xs text-green-100 mt-2 bg-green-500/50 inline-block px-2 py-1 rounded">Top 10% of Industry</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                        <p className="font-medium text-gray-500">Carbon Footprint</p>
                        <Globe className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-3xl font-bold text-gray-900">840</h2>
                        <span className="text-xs text-gray-400">tCO2e</span>
                    </div>
                    <p className="text-xs text-green-600 mt-2 font-medium">↓ 5% vs last year</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                        <p className="font-medium text-gray-500">Renewable Mix</p>
                        <Leaf className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-3xl font-bold text-gray-900">42%</h2>
                        <span className="text-xs text-gray-400">of total energy</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5 mt-3">
                        <div className="bg-green-500 h-1.5 rounded-full" style={{ width: '42%' }}></div>
                    </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                        <p className="font-medium text-gray-500">Scope 1 & 2</p>
                        <Target className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex items-baseline gap-2">
                        <h2 className="text-3xl font-bold text-gray-900">On Track</h2>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Next Milestone: 2026</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Emissions Tracker */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-900">Emissions by Scope</h3>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-slate-700"></span>
                                <span className="text-xs text-gray-600">Scope 1</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-teal-500"></span>
                                <span className="text-xs text-gray-600">Scope 2</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                                <span className="text-xs text-gray-600">Scope 3</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-[300px]">
                        <Line
                            data={{
                                labels: ['2020', '2021', '2022', '2023', '2024', '2025 (Proj)'],
                                datasets: [
                                    {
                                        label: 'Scope 1',
                                        data: [500, 480, 450, 420, 400, 380],
                                        borderColor: '#334155', // Slate 700
                                        backgroundColor: 'rgba(51, 65, 85, 0.5)',
                                        fill: true,
                                        tension: 0.4
                                    },
                                    {
                                        label: 'Scope 2',
                                        data: [800, 750, 600, 550, 480, 400],
                                        borderColor: '#14b8a6', // Teal 500
                                        backgroundColor: 'rgba(20, 184, 166, 0.5)',
                                        fill: true,
                                        tension: 0.4
                                    },
                                    {
                                        label: 'Scope 3',
                                        data: [1200, 1150, 1100, 1050, 1000, 950],
                                        borderColor: '#34d399', // Emerald 400
                                        backgroundColor: 'rgba(52, 211, 153, 0.5)',
                                        fill: true,
                                        tension: 0.4
                                    }
                                ]
                            }}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { display: false },
                                    tooltip: { mode: 'index', intersect: false }
                                },
                                scales: {
                                    y: { stacked: true, grid: { color: '#f1f5f9' }, border: { display: false } },
                                    x: { grid: { display: false }, border: { display: false } }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Reduction Goals */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-6">Net-Zero Pathway</h3>
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-gray-700">2030 Interim Goal</span>
                                <span className="text-gray-500">65% Achieved</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-teal-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </div>

                        <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                            <h4 className="font-bold text-green-900 text-sm mb-2">Recommended Actions</h4>
                            <ul className="space-y-2">
                                <li className="flex gap-2 text-sm text-green-800">
                                    <span className="text-green-500 font-bold">•</span>
                                    Switch Fleet to EV (Impact: -15%)
                                </li>
                                <li className="flex gap-2 text-sm text-green-800">
                                    <span className="text-green-500 font-bold">•</span>
                                    Offset remaining Scope 2 (Impact: -8%)
                                </li>
                            </ul>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <p className="text-xs text-gray-500 mb-2">Simulate Goal Adjustment</p>
                            <input type="range" className="w-full accent-teal-600 h-2 bg-gray-200 rounded-lg cursor-pointer" />
                            <div className="flex justify-between text-xs text-gray-400 mt-1">
                                <span>Conservative</span>
                                <span>Aggressive</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
