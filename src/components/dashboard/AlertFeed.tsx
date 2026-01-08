import { AlertCircle, Clock, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

const alerts = [
    {
        id: 1,
        title: 'Contract expiring soon',
        message: 'Texas Factory contract ends in 30 days.',
        type: 'critical',
        time: '2 hours ago'
    },
    {
        id: 2,
        title: 'Weather Alert',
        message: 'Heat wave expected in California region.',
        type: 'warning',
        time: '5 hours ago'
    },
    {
        id: 3,
        title: 'ESG Goal Met',
        message: 'Q4 Carbon reduction target achieved.',
        type: 'success',
        time: '1 day ago'
    },
    {
        id: 4,
        title: 'Unusual Usage Detected',
        message: 'Spike in consumption at NY HQ.',
        type: 'warning',
        time: '2 days ago'
    }
];

export default function AlertFeed() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 h-full flex flex-col">
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Alerts & Notifications</h3>
                <span className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full">4 New</span>
            </div>

            <div className="p-4 flex-1 overflow-y-auto space-y-4">
                {alerts.map(alert => (
                    <div key={alert.id} className="flex gap-4 items-start p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                        <div className={clsx("mt-1", {
                            'text-red-500': alert.type === 'critical',
                            'text-orange-500': alert.type === 'warning',
                            'text-green-500': alert.type === 'success'
                        })}>
                            {alert.type === 'critical' && <AlertCircle className="w-5 h-5" />}
                            {alert.type === 'warning' && <Clock className="w-5 h-5" />}
                            {alert.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-semibold text-gray-900">{alert.title}</h4>
                            <p className="text-sm text-gray-500 mt-0.5 line-clamp-2">{alert.message}</p>
                            <p className="text-xs text-gray-400 mt-2">{alert.time}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t border-gray-100">
                <button className="text-sm text-primary-600 font-medium hover:text-primary-700 w-full text-center">View All Alerts</button>
            </div>
        </div>
    );
}
