import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { CloudRain, Sun, Thermometer, Wind, AlertTriangle } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function WeatherImpact() {
    return (
        <div className="space-y-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Weather Impact Analysis</h1>
                <p className="text-gray-500 mt-1">Correlate consumption patterns with meteorological events.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Weather Overlay Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-900">Usage vs Temperature (HDD/CDD)</h3>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-xs">
                                <div className="w-3 h-0.5 bg-blue-500"></div> Usage
                            </div>
                            <div className="flex items-center gap-1 text-xs">
                                <div className="w-3 h-0.5 bg-orange-500 border-dashed border-b-2"></div> Temp (°F)
                            </div>
                        </div>
                    </div>
                    <div className="h-[350px]">
                        <Line
                            data={{
                                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                                datasets: [
                                    {
                                        label: 'Usage (kWh)',
                                        data: [4200, 4100, 4800, 5200, 4900, 3500, 3200],
                                        borderColor: '#0ea5e9',
                                        backgroundColor: 'rgba(14, 165, 233, 0.1)',
                                        fill: true,
                                        yAxisID: 'y',
                                        tension: 0.4
                                    },
                                    {
                                        label: 'Temp (°F)',
                                        data: [72, 75, 82, 91, 85, 76, 70],
                                        borderColor: '#f97316',
                                        borderDash: [5, 5],
                                        yAxisID: 'y1',
                                        tension: 0.4
                                    }
                                ]
                            }}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                interaction: { mode: 'index', intersect: false },
                                scales: {
                                    y: {
                                        type: 'linear',
                                        display: true,
                                        position: 'left',
                                        title: { display: true, text: 'Usage (kWh)' }
                                    },
                                    y1: {
                                        type: 'linear',
                                        display: true,
                                        position: 'right',
                                        title: { display: true, text: 'Temp (°F)' },
                                        grid: { drawOnChartArea: false }
                                    },
                                    x: { grid: { display: false } }
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Predictive Alerts Panel */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <CloudRain className="w-5 h-5 text-gray-600" /> 5-Day Forecast
                        </h3>
                        <div className="grid grid-cols-5 gap-2 text-center">
                            <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                                <span className="text-xs font-semibold text-gray-500 mb-1">MON</span>
                                <Sun className="w-6 h-6 text-yellow-500 mb-1" />
                                <span className="text-sm font-bold">88°</span>
                            </div>
                            <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                                <span className="text-xs font-semibold text-gray-500 mb-1">TUE</span>
                                <Sun className="w-6 h-6 text-yellow-500 mb-1" />
                                <span className="text-sm font-bold">92°</span>
                            </div>
                            <div className="flex flex-col items-center p-2 bg-blue-50 border border-blue-100 rounded-lg">
                                <span className="text-xs font-semibold text-blue-600 mb-1">WED</span>
                                <CloudRain className="w-6 h-6 text-blue-500 mb-1" />
                                <span className="text-sm font-bold">85°</span>
                            </div>
                            <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                                <span className="text-xs font-semibold text-gray-500 mb-1">THU</span>
                                <Wind className="w-6 h-6 text-gray-400 mb-1" />
                                <span className="text-sm font-bold">78°</span>
                            </div>
                            <div className="flex flex-col items-center p-2 bg-gray-50 rounded-lg">
                                <span className="text-xs font-semibold text-gray-500 mb-1">FRI</span>
                                <Sun className="w-6 h-6 text-yellow-500 mb-1" />
                                <span className="text-sm font-bold">82°</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-500" /> Predictive Alerts
                        </h3>
                        <div className="space-y-4">
                            <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                                <p className="text-xs font-bold text-red-700 uppercase mb-1">Heat Wave Warning</p>
                                <p className="text-sm text-gray-800">Tue-Wed temps &gt;90°F. Expected cooling load increase: <span className="font-bold">25%</span>.</p>
                                <button className="text-xs text-red-600 font-medium mt-2 hover:underline">View Mitigation Plan</button>
                            </div>
                            <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                                <p className="text-xs font-bold text-blue-700 uppercase mb-1">Storm Alert</p>
                                <p className="text-sm text-gray-800">Thunderstorms predicted Wed evening. Verify backup generator readiness.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Impact Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-orange-100 rounded-full text-orange-600"><Thermometer className="w-6 h-6" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Cooling Degree Days</p>
                        <p className="text-xl font-bold text-gray-900">42 CDD <span className="text-sm text-green-500 font-medium">(-2 vs Avg)</span></p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600"><CloudRain className="w-6 h-6" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Precipitation</p>
                        <p className="text-xl font-bold text-gray-900">2.4 in <span className="text-sm text-red-500 font-medium">(+0.5 vs Avg)</span></p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-gray-100 rounded-full text-gray-600"><Wind className="w-6 h-6" /></div>
                    <div>
                        <p className="text-sm text-gray-500">Avg Wind Speed</p>
                        <p className="text-xl font-bold text-gray-900">12 mph <span className="text-sm text-gray-400 font-medium">(Normal)</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
