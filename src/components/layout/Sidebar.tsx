import {
    LayoutDashboard,
    Building2,
    FileText,
    Zap,
    DollarSign,
    Leaf,
    Users,
    Settings,
    LogOut
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Building2, label: 'Portfolio', path: '/portfolio' },
    { icon: FileText, label: 'Contracts', path: '/contracts' },
    { icon: Zap, label: 'Usage', path: '/usage' },
    { icon: DollarSign, label: 'Cost', path: '/cost' },
    { icon: Leaf, label: 'ESG / Sustainability', path: '/esg' },
    { icon: Users, label: 'Peer Review', path: '/peer-review' },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <aside className="w-64 bg-primary-900 text-white flex flex-col h-screen transition-all duration-300">
            <div className="p-6 border-b border-primary-800 flex items-center gap-3">
                <div className="w-8 h-8 bg-secondary-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" fill="currentColor" />
                </div>
                <h1 className="text-xl font-bold tracking-tight">EnergyOne</h1>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group',
                                isActive
                                    ? 'bg-primary-800 text-white shadow-sm'
                                    : 'text-primary-100 hover:bg-primary-800/50 hover:text-white'
                            )}
                        >
                            <item.icon className={clsx("w-5 h-5", isActive ? "text-secondary-500" : "text-primary-300 group-hover:text-white")} />
                            <span className="font-medium text-sm">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-primary-800">
                <button className="flex items-center gap-3 px-3 py-2.5 w-full text-left rounded-lg text-primary-100 hover:bg-primary-800/50 hover:text-white transition-colors">
                    <Settings className="w-5 h-5 text-primary-300" />
                    <span className="font-medium text-sm">Settings</span>
                </button>
                <button className="flex items-center gap-3 px-3 py-2.5 w-full text-left rounded-lg text-primary-100 hover:bg-primary-800/50 hover:text-white transition-colors mt-1">
                    <LogOut className="w-5 h-5 text-primary-300" />
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
}
