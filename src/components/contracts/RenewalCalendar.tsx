import { Calendar, AlertCircle } from 'lucide-react';

export default function RenewalCalendar() {
    const events = [
        { date: 'May 15', title: 'Texas Grid Co Renewal', days: 30, type: 'critical' },
        { date: 'Jun 01', title: 'Q2 Tariff Review', days: 45, type: 'warning' },
        { date: 'Aug 20', title: 'SolarSolutions Option', days: 120, type: 'normal' },
    ];

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-gray-500" />
                <h3 className="font-bold text-gray-900">Renewal Calendar</h3>
            </div>

            <div className="space-y-4">
                {events.map((event, i) => (
                    <div key={i} className="flex gap-3 items-start relative pl-4 border-l-2 border-gray-100 hover:border-primary-500 transition-colors">
                        <div className="flex-1">
                            <p className="text-xs font-bold text-gray-500 uppercase mb-0.5">{event.date}</p>
                            <p className="text-sm font-medium text-gray-900">{event.title}</p>
                            {event.type === 'critical' ? (
                                <div className="flex items-center gap-1 mt-1 text-red-600 text-xs font-semibold">
                                    <AlertCircle className="w-3 h-3" />
                                    <span>Action needed in {event.days} days</span>
                                </div>
                            ) : (
                                <p className="text-xs text-gray-400 mt-1">{event.days} days remaining</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-4 text-xs font-medium text-primary-600 hover:text-primary-700 w-full text-left">View full calendar →</button>
        </div>
    );
}
