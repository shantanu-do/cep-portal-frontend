import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
} from 'chart.js';
import { AlertTriangle, Zap, Activity, Filter } from 'lucide-react';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
);

export default function Usage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Usage Analysis</h1>
                    <p className="text-gray-500 mt-1">Granular consumption tracking with anomaly detection.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
                        <Filter className="w-4 h-4" /> Filter by Site
                    </button>
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        <button className="px-3 py-1 bg-white shadow-sm rounded-md text-sm font-medium text-gray-900">kWh</button>
                        <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-700">Cost</button>
                    </div>
                </div>
            </div>

            {/* Main Trend Chart */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-primary-500" /> Usage Trends
                    </h3>
                    <select className="text-sm bg-gray-50 border border-gray-200 rounded-lg px-2 py-1">
                        <option>Last 30 Days</option>
                        <option>Last Quarter</option>
                        <option>Year to Date</option>
                    </select>
                </div>
                <div className="h-[350px]">
                    <Line
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                                legend: { position: 'top', align: 'end' },
                            },
                            scales: {
                                y: { beginAtZero: true, grid: { color: '#f1f5f9' }, border: { display: false } },
                                x: { grid: { display: false }, border: { display: false } }
                            }
                        }}
                        data={{
                            labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24'],
                            datasets: [
                                {
                                    label: 'Current Period (kWh)',
                                    data: [500, 520, 480, 460, 490, 600, 750, 800, 780, 720, 680, 650, 640, 660, 700, 750, 800, 820, 780, 700, 600, 550, 520, 500],
                                    borderColor: '#0ea5e9',
                                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                                    fill: true,
                                    tension: 0.4
                                },
                                {
                                    label: 'Previous Period',
                                    data: [480, 500, 450, 440, 470, 580, 700, 750, 740, 680, 650, 620, 610, 630, 680, 720, 760, 780, 740, 660, 580, 520, 500, 480],
                                    borderColor: '#cbd5e1',
                                    borderDash: [5, 5],
                                    fill: false,
                                    tension: 0.4
                                }
                            ]
                        }}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Breakdown Chart */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-yellow-500" /> Usage by Category
                    </h3>
                    <div className="h-[250px] flex items-center justify-center">
                        <Doughnut
                            data={{
                                labels: ['HVAC', 'Lighting', 'Manufacturing', 'IT Equipment', 'EV Charging'],
                                datasets: [{
                                    data: [45, 15, 25, 10, 5],
                                    backgroundColor: [
                                        '#0ea5e9', // Blue
                                        '#22c55e', // Green
                                        '#f59e0b', // Amber
                                        '#8b5cf6', // Violet
                                        '#ec4899', // Pink
                                    ],
                                    borderWidth: 0,
                                }]
                            }}
                            options={{
                                plugins: {
                                    legend: { position: 'right', labels: { boxWidth: 10, usePointStyle: true } }
                                },
                                maintainAspectRatio: false,
                                cutout: '70%'
                            }}
                        />
                    </div>
                </div>

                {/* Anomaly Detection Panel */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-500" /> Detected Anomalies
                        </h3>
                        <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-bold">2 New</span>
                    </div>

                    <div className="space-y-4">
                        <div className="p-4 bg-red-50/50 rounded-lg border border-red-100 flex gap-4">
                            <div className="mt-1">
                                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold text-xs">
                                    !
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-gray-900 text-sm">Unexpected Spike at HQ</h4>
                                    <span className="text-xs text-gray-500">2 hrs ago</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">
                                    Usage exceeded baseline by 45%. Possible causes: <span className="font-medium text-gray-800">Malfunctioning HVAC controller</span> or <span className="font-medium text-gray-800">Unscheduled production run</span>.
                                </p>
                                <div className="flex gap-3 mt-3">
                                    <button className="text-xs font-medium text-red-600 bg-white border border-red-200 px-3 py-1.5 rounded hover:bg-red-50">Investigate</button>
                                    <button className="text-xs font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5">Dismiss</button>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 bg-yellow-50/50 rounded-lg border border-yellow-100 flex gap-4">
                            <div className="mt-1">
                                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold text-xs">
                                    ?
                                </div>
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-gray-900 text-sm">After-hours Lighting</h4>
                                    <span className="text-xs text-gray-500">Yesterday</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">
                                    Lighting load remained high (80%) during off-peak hours (10 PM - 5 AM) at Texas Loading Dock.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
