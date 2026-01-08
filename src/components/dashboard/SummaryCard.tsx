import clsx from 'clsx';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SummaryCardProps {
    title: string;
    value: string;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    label?: string;
    icon: LucideIcon;
    color?: 'blue' | 'green' | 'orange' | 'purple';
}

const colorMap = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    orange: 'bg-orange-50 text-orange-600',
    purple: 'bg-purple-50 text-purple-600',
};

export default function SummaryCard({ title, value, trend, trendValue, label, icon: Icon, color = 'blue' }: SummaryCardProps) {
    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
                </div>
                <div className={clsx("p-2 rounded-lg", colorMap[color])}>
                    <Icon className="w-5 h-5" />
                </div>
            </div>

            {(trend || label) && (
                <div className="mt-4 flex items-center gap-2">
                    {trend === 'up' && <ArrowUpRight className="w-4 h-4 text-green-500" />}
                    {trend === 'down' && <ArrowDownRight className="w-4 h-4 text-red-500" />}
                    {trend === 'neutral' && <Minus className="w-4 h-4 text-gray-400" />}

                    <span className={clsx("text-sm font-medium", {
                        'text-green-600': trend === 'up',
                        'text-red-600': trend === 'down',
                        'text-gray-500': trend === 'neutral'
                    })}>
                        {trendValue}
                    </span>
                    {label && <span className="text-sm text-gray-400">{label}</span>}
                </div>
            )}
        </div>
    );
}
