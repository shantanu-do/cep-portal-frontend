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
import { Line } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
        mode: 'index' as const,
        intersect: false,
    },
    plugins: {
        legend: {
            position: 'top' as const,
            align: 'end' as const,
            labels: {
                usePointStyle: true,
                boxWidth: 8,
                font: {
                    family: 'Inter',
                    size: 12
                }
            }
        },
        title: {
            display: false,
        },
        tooltip: {
            backgroundColor: '#1e293b',
            padding: 12,
            titleFont: { family: 'Inter', size: 13 },
            bodyFont: { family: 'Inter', size: 12 },
            cornerRadius: 8,
            displayColors: false
        }
    },
    scales: {
        y: {
            type: 'linear' as const,
            display: true,
            position: 'left' as const,
            grid: {
                display: true,
                color: '#f1f5f9',
            },
            border: {
                display: false
            }
        },
        y1: {
            type: 'linear' as const,
            display: true,
            position: 'right' as const,
            grid: {
                display: false,
            },
            border: {
                display: false
            }
        },
        x: {
            grid: {
                display: false
            },
            border: {
                display: false
            }
        }
    },
};

const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

const data = {
    labels,
    datasets: [
        {
            label: 'Usage (kWh)',
            data: [65000, 59000, 80000, 81000, 56000, 55000, 40000],
            borderColor: '#0ea5e9', // primary-500
            backgroundColor: 'rgba(14, 165, 233, 0.1)',
            yAxisID: 'y',
            fill: true,
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 6
        },
        {
            label: 'Cost ($)',
            data: [28000, 48000, 40000, 19000, 86000, 27000, 90000],
            borderColor: '#22c55e', // secondary-500
            backgroundColor: 'transparent',
            yAxisID: 'y1',
            borderDash: [5, 5],
            tension: 0.4,
            pointRadius: 0,
            pointHoverRadius: 6
        },
    ],
};

export default function TimelineChart() {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-900">Portfolio Performance Trends</h3>
                <select className="text-sm border-gray-200 rounded-lg text-gray-500 bg-gray-50 border p-1.5 focus:outline-none">
                    <option>Last 6 Months</option>
                    <option>Year to Date</option>
                    <option>Last Year</option>
                </select>
            </div>
            <div className="flex-1 min-h-[300px]">
                <Line options={options} data={data} />
            </div>
        </div>
    );
}
