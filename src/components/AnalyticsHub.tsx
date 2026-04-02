import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { GlassCard } from './GlassCard';
import { 
  TrendingUp, 
  Target, 
  Zap, 
  Clock, 
  AlertCircle,
  MoreVertical,
  Calendar,
  Download,
  Share2
} from 'lucide-react';

const throughputData = [
  { name: 'Jan', processed: 4000, optimized: 2400 },
  { name: 'Feb', processed: 3000, optimized: 1398 },
  { name: 'Mar', processed: 2000, optimized: 9800 },
  { name: 'Apr', processed: 2780, optimized: 3908 },
  { name: 'May', processed: 1890, optimized: 4800 },
  { name: 'Jun', processed: 2390, optimized: 3800 },
];

const departmentUsage = [
  { name: 'HR', value: 400 },
  { name: 'Finance', value: 300 },
  { name: 'Ops', value: 300 },
  { name: 'Support', value: 200 },
];

const COLORS = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b'];

export const AnalyticsHub = () => {
    return (
        <div className="space-y-8 pb-32">
            {/* Action Bar */}
            <div className="flex justify-between items-center bg-slate-900/40 p-5 rounded-3xl border border-slate-800">
               <div className="flex gap-4">
                  <div className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 flex items-center gap-2">
                     <Calendar size={14} /> Full Q1 Report
                  </div>
                  <div className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 flex items-center gap-2">
                     <Target size={14} /> KPI Set: Corporate v2.0
                  </div>
               </div>
               <div className="flex gap-2">
                  <button className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-white border border-slate-700 transition-all shadow-xl shadow-slate-900/50">
                     <Share2 size={18} />
                  </button>
                  <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold text-white shadow-xl shadow-indigo-600/30 transition-all">
                     <Download size={18} /> Export Performance Data
                  </button>
               </div>
            </div>

            {/* Performance Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <GlassCard className="p-8 h-[450px]">
                  <div className="flex justify-between items-center mb-10">
                     <div>
                        <h3 className="text-xl font-black text-white">Throughput Velocity</h3>
                        <p className="text-slate-500 text-sm">Monthly comparison of processed vs optimized tasks</p>
                     </div>
                     <TrendingUp className="text-emerald-500" />
                  </div>
                  <div className="h-[300px] w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={throughputData}>
                           <defs>
                              <linearGradient id="colorProc" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                                 <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                           <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                           <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                           <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px' }} />
                           <Area type="monotone" dataKey="processed" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorProc)" />
                           <Area type="monotone" dataKey="optimized" stroke="#0ea5e9" strokeWidth={3} fillOpacity={0} />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
               </GlassCard>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <GlassCard className="p-8">
                     <h3 className="text-lg font-black text-white mb-6">Execution Mix</h3>
                     <div className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                           <PieChart>
                              <Pie
                                 data={departmentUsage}
                                 cx="50%"
                                 cy="50%"
                                 innerRadius={60}
                                 outerRadius={90}
                                 paddingAngle={8}
                                 dataKey="value"
                              >
                                 {departmentUsage.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="rgba(0,0,0,0.2)" />
                                 ))}
                              </Pie>
                              <Tooltip />
                           </PieChart>
                        </ResponsiveContainer>
                     </div>
                     <div className="grid grid-cols-2 gap-4 mt-4">
                        {departmentUsage.map((entry, index) => (
                           <div key={entry.name} className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                              <span className="text-xs font-bold text-slate-400">{entry.name}</span>
                           </div>
                        ))}
                     </div>
                  </GlassCard>

                  <GlassCard className="p-8 bg-indigo-600/5 border-indigo-500/20">
                     <div className="flex flex-col h-full justify-between">
                        <div>
                           <div className="w-12 h-12 bg-indigo-600/20 rounded-xl flex items-center justify-center text-indigo-400 mb-4 border border-indigo-500/30">
                              <Zap size={24} fill="currentColor" />
                           </div>
                           <h3 className="text-xl font-black text-white leading-tight mb-2">Automated Optimization Prediction</h3>
                           <p className="text-slate-500 text-sm">Our AI predicts next month's workload will increase by <span className="text-indigo-400 font-bold">14.2%</span> due to seasonal trends.</p>
                        </div>
                        <div className="space-y-4 pt-6">
                           <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                              <div className="h-full w-[82%] bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(79,70,229,0.4)]"></div>
                           </div>
                           <p className="text-[10px] uppercase font-black tracking-widest text-slate-600">Infrastructure Capacity: 82% utilized</p>
                        </div>
                     </div>
                  </GlassCard>
               </div>
            </div>

            {/* Detailed Metrics Table */}
            <GlassCard className="p-0 overflow-hidden">
               <div className="p-8 border-b border-slate-800 flex justify-between items-center">
                  <h2 className="text-xl font-black text-white uppercase tracking-tighter">Workflow Performance Matrix</h2>
                  <div className="p-2.5 bg-slate-800 rounded-xl text-slate-400 hover:text-white cursor-pointer transition-all">
                     <MoreVertical size={18} />
                  </div>
               </div>
               <div className="w-full overflow-x-auto">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="bg-slate-900/50 text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-800">
                           <th className="px-8 py-4">Process Name</th>
                           <th className="px-8 py-4">Avg. Cycle Time</th>
                           <th className="px-8 py-4">Reliability</th>
                           <th className="px-8 py-4">AI Score</th>
                           <th className="px-8 py-4">Action</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-800/40">
                        {['Invoice Processing', 'Lead Qualification', 'Employee Onboarding', 'Refund Dispatch', 'System Health Check'].map((name, i) => (
                           <tr key={name} className="hover:bg-slate-800/20 transition-all group">
                              <td className="px-8 py-6 font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight text-sm">{name}</td>
                              <td className="px-8 py-6 text-slate-400 font-medium font-mono text-xs">{(Math.random() * 5 + 1).toFixed(1)} hrs</td>
                              <td className="px-8 py-6">
                                 <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                    <span className="text-slate-300 font-bold text-xs">99.{(Math.random() * 9).toFixed(0)}%</span>
                                 </div>
                              </td>
                              <td className="px-8 py-6">
                                 <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-md text-indigo-400 font-black text-[10px] animate-pulse-slow">
                                    A+ OPTIMIZED
                                 </div>
                              </td>
                              <td className="px-8 py-6 text-right">
                                 <button className="text-indigo-400 font-black text-[10px] border-b-2 border-indigo-400/20 hover:border-indigo-400 transition-all uppercase tracking-widest">Details</button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </GlassCard>
        </div>
    );
};
