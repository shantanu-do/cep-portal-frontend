import { Radar, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
} from 'chart.js';
import { Award, Info } from 'lucide-react';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
);

export default function PeerReview() {
    return (
        <div className="space-y-6">
            <div className="flex font-sans justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Peer Benchmarking</h1>
                    <p className="text-gray-500 mt-1">Compare your performance against anonymized industry data.</p>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">Compare with:</span>
                    <select className="bg-white border border-gray-200 rounded-lg text-sm px-3 py-2">
                        <option>Similar Size (Regional)</option>
                        <option>Industry Leaders (Global)</option>
                        <option>All Participants</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Radar Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                    <h3 className="w-full font-bold text-gray-900 mb-6 flex items-center justify-between">
                        Performance Radar
                        <Info className="w-4 h-4 text-gray-400 cursor-help" />
                    </h3>
                    <div className="relative h-[400px] w-full max-w-[500px]">
                        <Radar
                            data={{
                                labels: ['Cost Efficiency', 'Carbon Footprint', 'Energy Intensity', 'Renewable Adoption', 'Grid Independence'],
                                datasets: [
                                    {
                                        label: 'Your Portfolio',
                                        data: [85, 75, 90, 60, 40],
                                        backgroundColor: 'rgba(14, 165, 233, 0.2)', // Sky 500
                                        borderColor: '#0ea5e9',
                                        borderWidth: 2,
                                    },
                                    {
                                        label: 'Industry Avg',
                                        data: [70, 60, 75, 40, 50],
                                        backgroundColor: 'rgba(100, 116, 139, 0.2)', // Slate 500
                                        borderColor: '#64748b',
                                        borderDash: [5, 5],
                                        borderWidth: 2,
                                    }
                                ]
                            }}
                            options={{
                                scales: {
                                    r: {
                                        ticks: { showLabelBackdrop: false, font: { size: 10 } },
                                        pointLabels: { font: { size: 12, weight: 'bold' } },
                                        suggestedMin: 0,
                                        suggestedMax: 100
                                    }
                                },
                                plugins: {
                                    legend: { position: 'bottom' }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Comparison Bars */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-1/2">
                        <h3 className="font-bold text-gray-900 mb-6">Efficiency Gap Analysis</h3>
                        <div className="h-[200px]">
                            <Bar
                                data={{
                                    labels: ['Site A', 'Site B', 'Site C', 'Site D', 'Site E'],
                                    datasets: [
                                        {
                                            label: 'Variance vs Peer Avg (%)',
                                            data: [15, -10, 5, 25, -5],
                                            backgroundColor: (context) => {
                                                const val = context.raw as number;
                                                return val > 0 ? '#ef4444' : '#22c55e'; // Red for higher usage, Green for lower
                                            }
                                        }
                                    ]
                                }}
                                options={{
                                    indexAxis: 'y',
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: { x: { grid: { display: false } } }
                                }}
                            />
                        </div>
                        <p className="text-xs text-center text-gray-500 mt-2">Relative usage per sq. ft.</p>
                    </div>

                    <div className="bg-gradient-to-r from-primary-900 to-primary-800 rounded-xl p-6 text-white h-[calc(50%-1.5rem)] flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-white/10 rounded-lg">
                                <Award className="w-6 h-6 text-yellow-400" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Top 15%</h3>
                                <p className="text-primary-200 text-sm">Overall Efficiency Ranking</p>
                            </div>
                        </div>
                        <p className="text-sm text-primary-100 leading-relaxed mb-4">
                            Your portfolio outperforms 85% of peers in the <span className="font-bold">Manufacturing</span> sector.
                            Greatest strength: <span className="font-bold text-white">HVAC Optimization</span>.
                        </p>
                        <button className="self-start text-xs font-bold text-white uppercase tracking-wider border-b border-primary-400 pb-0.5 hover:text-primary-200">
                            Download Certificate
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
