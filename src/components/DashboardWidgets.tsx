import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  BrainCircuit,
  Zap,
  MoreVertical
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { GlassCard } from './GlassCard';

const data = [
  { name: 'Mon', active: 120, completed: 80 },
  { name: 'Tue', active: 150, completed: 110 },
  { name: 'Wed', active: 180, completed: 140 },
  { name: 'Thu', active: 140, completed: 160 },
  { name: 'Fri', active: 210, completed: 190 },
  { name: 'Sat', active: 90, completed: 70 },
  { name: 'Sun', active: 110, completed: 95 },
];

const efficiencyData = [
  { name: 'HR', value: 85 },
  { name: 'Fin', value: 92 },
  { name: 'Ops', value: 78 },
  { name: 'Sup', value: 88 },
  { name: 'Dev', value: 95 },
];

interface StatCardProps {
  title: string;
  value: string | number;
  trend: number;
  icon: React.ElementType;
  color: string;
}

export const StatCard = ({ title, value, trend, icon: Icon, color }: StatCardProps) => (
  <GlassCard className="p-6">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 border border-current border-opacity-20`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trend >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
        {trend >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {Math.abs(trend)}%
      </div>
    </div>
    <div>
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-white mt-1">{value}</h3>
    </div>
    
    {/* Micro-sparkline simulation */}
    <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
       <div 
         className={`h-full rounded-full ${color.replace('text-', 'bg-')} transition-all duration-1000 ease-out`}
         style={{ width: `${Math.random() * 40 + 60}%` }}
       ></div>
    </div>
  </GlassCard>
);

export const ActiveWorkflowsChart = () => (
  <GlassCard className="p-8 h-[400px] flex flex-col">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h3 className="text-lg font-bold text-white">Workflow Activity</h3>
        <p className="text-slate-400 text-sm">Real-time throughput across all departments</p>
      </div>
      <div className="flex bg-slate-900/50 p-1 rounded-lg border border-slate-800">
        <button className="px-3 py-1 text-xs font-medium bg-indigo-600 text-white rounded-md shadow-lg shadow-indigo-500/20">7 Days</button>
        <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-300">30 Days</button>
      </div>
    </div>
    
    <div className="flex-1 w-full min-h-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#64748b', fontSize: 12 }} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
            itemStyle={{ color: '#fff' }}
          />
          <Area 
            type="monotone" 
            dataKey="active" 
            stroke="#6366f1" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorActive)" 
            animationDuration={2000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </GlassCard>
);

export const EfficiencyBarChart = () => (
    <GlassCard className="p-8 h-[400px] flex flex-col">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h3 className="text-lg font-bold text-white">Department Efficiency</h3>
                <p className="text-slate-400 text-sm">Average task completion rate (%)</p>
            </div>
            <Activity className="text-indigo-500 w-5 h-5" />
        </div>

        <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={efficiencyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748b', fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748b', fontSize: 12 }}
                        domain={[0, 100]}
                    />
                    <Tooltip 
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                        {efficiencyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#0ea5e9'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    </GlassCard>
);

export const TasksList = () => (
  <GlassCard className="p-0">
    <div className="p-6 border-b border-slate-800/50 flex justify-between items-center">
      <h3 className="text-lg font-bold text-white">Priority Inbox</h3>
      <button className="text-xs font-semibold text-indigo-400 hover:text-indigo-300">View All Tasks</button>
    </div>
    <div className="divide-y divide-slate-800/50">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="p-4 hover:bg-slate-800/30 transition-colors flex items-center gap-4 group">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${i === 2 ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
            {i === 2 ? <AlertCircle size={20} /> : <Clock size={20} />}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-white truncate">Finance: Q1 Budget Review Approval</h4>
            <p className="text-xs text-slate-500 mt-0.5">Assigned to you • 2 hours remaining</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
              Review
            </button>
            <button className="p-1.5 rounded-lg text-slate-500 hover:text-white">
              <MoreVertical size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </GlassCard>
);

export const AIOptimizationCard = () => (
  <GlassCard className="p-6 bg-gradient-to-br from-indigo-600/20 to-blue-600/10 border-indigo-500/30 relative overflow-hidden h-full">
    {/* Abstract AI Visual decoration */}
    <div className="absolute -right-12 -top-12 w-48 h-48 bg-indigo-500/10 blur-[60px] rounded-full"></div>
    <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-blue-500/10 blur-[60px] rounded-full"></div>
    
    <div className="relative z-10">
      <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm mb-4">
        <BrainCircuit size={18} />
        <span>AI INSIGHTS</span>
      </div>
      <h3 className="text-xl font-bold text-white mb-3">Process Bottleneck Detected</h3>
      <p className="text-slate-300 text-sm leading-relaxed mb-6">
        Finance approval workflows are stalling in the "Legal Review" stage. Suggesting parallel routing for non-disclosure items to reduce cycle time by <span className="text-emerald-400 font-bold underline decoration-emerald-400/30">24%</span>.
      </p>
      
      <div className="space-y-3">
        <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-100 transition-all shadow-xl shadow-white/5">
          <Zap size={16} fill="currentColor" />
          Implement Optimization
        </button>
        <button className="w-full py-3 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-all border border-white/10">
          View Detailed Analytics
        </button>
      </div>
    </div>
  </GlassCard>
);
