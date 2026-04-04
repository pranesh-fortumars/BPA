import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Workflow, 
  CheckSquare, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Briefcase,
  HelpCircle,
  Bot,
  FileText,
  Network,
  Layers,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', color: 'text-indigo-500' },
  { icon: Workflow, label: 'Orchestration Studio', path: '/builder', color: 'text-purple-500' },
  { icon: Bot, label: 'AI Agent Fleets', path: '/agents', color: 'text-emerald-500' },
  { icon: FileText, label: 'Neural Documents', path: '/documents', color: 'text-amber-500' },
  { icon: Network, label: 'Integration Hub', path: '/integrations', color: 'text-rose-500' },
  { icon: CheckSquare, label: 'My Tasks', path: '/tasks', color: 'text-blue-500' },
];

const analyticItems = [
  { icon: BarChart3, label: 'Process Intelligence', path: '/analytics', color: 'text-indigo-400' },
  { icon: Layers, label: 'Departmental', path: '/departments', color: 'text-slate-400' },
];

const adminItems = [
  { icon: ShieldCheck, label: 'Security & Access', path: '/security' },
  { icon: ClipboardList, label: 'Compliance Audit', path: '/audit' },
  { icon: Settings, label: 'System Settings', path: '/settings' },
];

export const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Dynamically determine active item from URL path
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  
  const getActiveItem = () => {
    const allItems = [...menuItems, ...analyticItems, ...adminItems];
    const match = allItems.find(item => currentPath.startsWith(item.path || ''));
    return match ? match.label : 'Dashboard';
  };

  const activeItem = getActiveItem();

  const containerVariants = {
    expanded: { width: '280px' },
    collapsed: { width: '88px' }
  };

  return (
    <motion.div 
      initial="expanded"
      animate={isCollapsed ? "collapsed" : "expanded"}
      variants={containerVariants}
      className="fixed left-0 top-0 h-screen bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col z-50 transition-all duration-300 ease-in-out shadow-2xl"
    >
      {/* Brand area */}
      <div className="h-20 flex items-center px-6 relative border-b border-slate-800/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
            <Zap className="text-white w-6 h-6 fill-current" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold text-xl tracking-tight text-white whitespace-nowrap"
              >
                BPA <span className="text-indigo-400">PRO</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-7 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white border border-slate-900 shadow-lg hover:bg-indigo-500 transition-colors z-50"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Main navigation */}
      <div className="flex-1 py-8 overflow-y-auto custom-scrollbar px-4 space-y-2">
        <div className="mb-4">
          {!isCollapsed && <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Workspace</p>}
          <div className="space-y-1">
            {menuItems.map((item) => (
              <SidebarItem 
                key={item.label}
                {...item}
                isActive={activeItem === item.label}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800/50 mt-4">
          {!isCollapsed && <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Intelligence</p>}
          <div className="space-y-1">
            {analyticItems.map((item) => (
              <SidebarItem 
                key={item.label}
                {...item}
                isActive={activeItem === item.label}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800/50 mt-4">
          {!isCollapsed && <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Governance</p>}
          <div className="space-y-1">
            {adminItems.map((item) => (
              <SidebarItem 
                key={item.label}
                {...item}
                isActive={activeItem === item.label}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        </div>
      </div>

      {/* User profile & Footer */}
      <div className="p-4 border-t border-slate-800/50">
        <div className={`flex items-center gap-3 p-2 rounded-xl transition-colors hover:bg-slate-800/50 cursor-pointer ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 rounded-full border-2 border-indigo-500/30 overflow-hidden bg-slate-800 flex-shrink-0">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Praneeth Kumar</p>
              <p className="text-xs text-slate-500 truncate">HQ Admin</p>
            </div>
          )}
        </div>
        {!isCollapsed && (
          <button className="w-full mt-4 flex items-center justify-center gap-2 p-3 rounded-lg text-slate-400 hover:text-white hover:bg-red-500/10 hover:border-red-500/30 border border-transparent transition-all">
            <LogOut size={18} />
            <span className="text-sm font-medium">Log out</span>
          </button>
        )}
      </div>
    </motion.div>
  );
};

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick?: () => void;
  color?: string;
  path?: string;
}

const SidebarItem = ({ icon: Icon, label, isActive, isCollapsed, onClick, color = "", path = "#" }: SidebarItemProps) => {
  return (
    <a
      href={path}
      onClick={onClick}
      className={`
        group relative flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all duration-200
        ${isActive ? 'bg-indigo-600/10 text-white shadow-[0_0_15px_rgba(79,70,229,0.1)] border border-indigo-500/30' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'}
        ${isCollapsed ? 'justify-center' : ''}
      `}
    >
      <Icon size={22} className={`${isActive ? color || 'text-indigo-400' : 'group-hover:text-slate-200'} transition-colors`} />
      
      {!isCollapsed && (
        <span className="text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis">
          {label}
        </span>
      )}

      {/* Tooltip for collapsed view */}
      {isCollapsed && (
        <div className="absolute left-full ml-6 px-3 py-1.5 bg-slate-800 text-white rounded-md text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl border border-slate-700 whitespace-nowrap z-50">
          {label}
        </div>
      )}

      {/* Active Indicator */}
      {isActive && (
        <div className="absolute right-3 w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_#6366f1]"></div>
      )}
    </a>
  );
};
