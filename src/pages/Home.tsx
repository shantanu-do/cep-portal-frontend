import { Building2, Zap, DollarSign, Leaf } from 'lucide-react';
import SummaryCard from '../components/dashboard/SummaryCard';
import MapView from '../components/dashboard/MapView';
import TimelineChart from '../components/dashboard/TimelineChart';
import AlertFeed from '../components/dashboard/AlertFeed';

export default function Home() {
    return (
        <div>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Portfolio Overview</h1>
                    <p className="text-gray-500 mt-1">Welcome back, John. Here is your energy portfolio summary.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">Export Report</button>
                    <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">Add Site</button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <SummaryCard
                    title="Total Sites"
                    value="142"
                    trend="up"
                    trendValue="+4"
                    label="this month"
                    icon={Building2}
                    color="blue"
                />
                <SummaryCard
                    title="Total Consumption"
                    value="1.2 GWh"
                    trend="down"
                    trendValue="-2.5%"
                    label="vs last month"
                    icon={Zap}
                    color="orange"
                />
                <SummaryCard
                    title="Total Spend"
                    value="$482.5k"
                    trend="up"
                    trendValue="+1.2%"
                    label="vs last month"
                    icon={DollarSign}
                    color="purple"
                />
                <SummaryCard
                    title="Carbon Footprint"
                    value="840 tCO2"
                    trend="down"
                    trendValue="-5%"
                    label="vs target"
                    icon={Leaf}
                    color="green"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px] mb-6">
                {/* Map Section - Takes 2 columns */}
                <div className="lg:col-span-2 h-full">
                    <MapView />
                </div>

                {/* Alert Feed - Takes 1 column */}
                <div className="h-full">
                    <AlertFeed />
                </div>
            </div>

            {/* Bottom Section: Charts */}
            <div className="h-[400px]">
                <TimelineChart />
            </div>
        </div>
    );
}
