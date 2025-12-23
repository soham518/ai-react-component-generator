import { Clock, CreditCard, LayoutDashboard, Lock, Menu, Plus, Search, Table } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
}

const Sidebar = ({ isOpen }: SidebarProps) => {
  return (
    <aside 
        className={`bg-slate-900 border-r border-slate-800 flex flex-col h-screen text-slate-300 transition-all duration-300 ease-in-out overflow-hidden flex-shrink-0 ${
          isOpen ? 'w-64 opacity-100' : 'w-0 opacity-0 border-none'
        }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white font-semibold">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span>React Gen</span>
        </div>
      </div>

      {/* Search & History Header */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
            <Clock className="w-4 h-4" />
            <span>History</span>
          </div>
          <Search className="w-4 h-4 text-slate-500 cursor-pointer hover:text-white" />
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-6">
        <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">Today</h3>
            <div className="space-y-1">
                <div className="group flex flex-col gap-1 p-2 rounded-lg bg-blue-600/10 border border-blue-600/20 cursor-pointer">
                    <div className="flex items-center gap-2 text-blue-400">
                        <LayoutDashboard className="w-4 h-4" />
                        <span className="font-medium text-sm">Dashboard Card</span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 pl-6">Chart area, statistic value, trend...</p>
                    <div className="flex items-center gap-2 pl-6 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        <span className="text-[10px] text-blue-400">Active Session</span>
                    </div>
                </div>

                <div className="group flex flex-col gap-1 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors text-slate-400 hover:text-slate-200">
                    <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4" />
                        <span className="font-medium text-sm">Authentication Form</span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 pl-6">Login with email, password valid...</p>
                    <span className="text-[10px] text-slate-600 pl-6">2 hours ago</span>
                </div>

                 <div className="group flex flex-col gap-1 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors text-slate-400 hover:text-slate-200">
                    <div className="flex items-center gap-2">
                        <Table className="w-4 h-4" />
                        <span className="font-medium text-sm">User Data Table</span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 pl-6">Sort, filter, pagination, export...</p>
                    <span className="text-[10px] text-slate-600 pl-6">5 hours ago</span>
                </div>
            </div>
        </div>
        
         <div>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">Yesterday</h3>
             <div className="space-y-1">
                <div className="group flex flex-col gap-1 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors text-slate-400 hover:text-slate-200">
                    <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span className="font-medium text-sm">Hero Section</span>
                    </div>
                     <p className="text-xs text-slate-500 line-clamp-1 pl-6">With animated gradient backgr...</p>
                    <span className="text-[10px] text-slate-600 pl-6">Oct 24, 2:30 PM</span>
                </div>
                 <div className="group flex flex-col gap-1 p-2 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors text-slate-400 hover:text-slate-200">
                    <div className="flex items-center gap-2">
                        <Menu className="w-4 h-4" />
                        <span className="font-medium text-sm">Navigation Bar</span>
                    </div>
                     <p className="text-xs text-slate-500 line-clamp-1 pl-6">Responsive with mobile menu dr...</p>
                    <span className="text-[10px] text-slate-600 pl-6">Oct 24, 11:15 AM</span>
                </div>
             </div>
        </div>
      </div>

      {/* Footer / New Session */}
      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center justify-center gap-2 p-3 rounded-lg border border-dashed border-slate-700 hover:bg-slate-800/50 hover:border-slate-600 transition-all text-sm font-medium text-slate-300">
            <Plus className="w-4 h-4" />
            New Session
        </button>
      </div>

      {/* User Profile (Optional based on typical sidebar layouts, implied by top right avatar but good to have) - Wait, top right avatar is in Main Area header typically, but image has it top right. Sidebar usually strictly nav. I'll stick to image.*/}
    </aside>
  );
};

export default Sidebar;
