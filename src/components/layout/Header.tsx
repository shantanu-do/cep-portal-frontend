import { Search, Bell, ChevronDown, Menu } from 'lucide-react';

export default function Header() {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex items-center gap-4 flex-1">
                <button className="p-2 -ml-2 hover:bg-gray-100 rounded-lg lg:hidden">
                    <Menu className="w-5 h-5 text-gray-600" />
                </button>

                <div className="relative max-w-md w-full hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search assets, contracts, or sites..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 mr-4">
                    <span className="text-sm text-gray-500 hidden sm:block">Context:</span>
                    <select className="bg-gray-50 border border-gray-200 rounded-md text-sm py-1.5 pl-2 pr-8 focus:outline-none focus:ring-1 focus:ring-primary-500 cursor-pointer text-gray-700 font-medium">
                        <option>All Portfolios</option>
                        <option>North America Region</option>
                        <option>EU Operations</option>
                    </select>
                </div>

                <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="h-8 w-px bg-gray-200 mx-1"></div>

                <button className="flex items-center gap-3 pl-2 py-1 hover:bg-gray-50 rounded-lg transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary-100 border border-primary-200 flex items-center justify-center text-primary-700 font-bold text-xs">
                        JD
                    </div>
                    <div className="hidden sm:block text-left">
                        <p className="text-sm font-medium text-gray-900 leading-none">John Doe</p>
                        <p className="text-xs text-gray-500 mt-0.5">Energy Manager</p>
                    </div>
                    <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
                </button>
            </div>
        </header>
    );
}
