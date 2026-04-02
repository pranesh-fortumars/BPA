import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  User, 
  MoreVertical,
  Filter,
  Search,
  Plus,
  LayoutGrid,
  List,
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  Trash2,
  CheckCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from './GlassCard';

const initialTasks = [
  { id: 1, title: 'Invoice Approval: HR Q1 Benefits', dept: 'HR', status: 'Pending', priority: 'High', delay: '2h overdue', assignee: 'Praneeth K.' },
  { id: 2, title: 'Vendor Onboarding: TechStack Inc', dept: 'Ops', status: 'In Review', priority: 'Medium', delay: '4h remaining', assignee: 'Praneeth K.' },
  { id: 3, title: 'Audit Log: Finance Review v2.1', dept: 'Finance', status: 'Blocked', priority: 'Critical', delay: 'AI Alert: Delay Expected', assignee: 'Praneeth K.' },
  { id: 4, title: 'Onboarding: Sarah J. (Dev)', dept: 'HR', status: 'Pending', priority: 'Medium', delay: '1d remaining', assignee: 'Praneeth K.' },
  { id: 5, title: 'Procurement: Laptops (Batch 4)', dept: 'Ops', status: 'Approved', priority: 'Low', delay: 'Completed', assignee: 'Praneeth K.' },
];

export const TasksView = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTab, setActiveTab] = useState('My Tasks');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = useMemo(() => {
     let result = tasks;
     if (activeTab !== 'My Tasks' && activeTab !== 'Archive') {
       // Mock department filtering for demonstration
       result = tasks.filter(t => t.dept.toLowerCase() === activeTab.replace(' Queue', '').toLowerCase());
     }
     if (searchQuery) {
       result = result.filter(t => 
         t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
         t.dept.toLowerCase().includes(searchQuery.toLowerCase())
       );
     }
     return result;
  }, [tasks, activeTab, searchQuery]);

  const completeTask = (id: number) => {
     setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addTask = () => {
     const newTask = {
       id: Date.now(),
       title: 'New Automation Request: ' + (Math.random() * 1000).toFixed(0),
       dept: 'Ops',
       status: 'Pending',
       priority: 'Medium',
       delay: 'Just Arrival',
       assignee: 'Praneeth K.'
     };
     setTasks(prev => [newTask, ...prev]);
  };

  return (
    <div className="space-y-6">
      {/* Filtering and Actions */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-slate-900/50 p-4 rounded-2xl border border-slate-800 gap-4">
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 whitespace-nowrap overflow-x-auto no-scrollbar">
           {['My Tasks', 'HR Queue', 'Finance Queue', 'Ops Queue', 'Archive'].map((tab) => (
             <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-500 hover:text-slate-300'}`}
             >
               {tab}
             </button>
           ))}
        </div>

        <div className="flex items-center gap-3">
           <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Find specific task..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all w-64"
              />
           </div>
           <button 
             onClick={addTask}
             className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold text-white shadow-xl shadow-indigo-600/20 transition-all active:scale-95"
           >
              <Plus size={18} /> Create Task
           </button>
        </div>
      </div>

      {/* Task List / Grid & Collaboration Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3 space-y-4 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.3 }}
                >
                  <GlassCard className="p-0 border-slate-800 overflow-hidden hover:border-indigo-500/30 transition-all group">
                    <div className="flex flex-col md:flex-row items-center">
                        <div className={`w-1.5 self-stretch ${task.priority === 'Critical' ? 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.4)]' : task.priority === 'High' ? 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.4)]' : 'bg-indigo-500 shadow-[0_0_12px_rgba(79,70,229,0.4)]'}`}></div>
                        
                        <div className="flex-1 p-6 flex flex-col md:flex-row items-center gap-8">
                           <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5">
                                 <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase tracking-widest border border-indigo-500/20">
                                    {task.dept}
                                 </span>
                                 <span className="text-slate-600 text-xs font-bold leading-none">•</span>
                                 <span className={`text-[10px] font-black uppercase tracking-widest ${task.status === 'Blocked' ? 'text-rose-400' : 'text-slate-400'}`}>
                                    {task.status}
                                 </span>
                              </div>
                              <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors truncate">
                                 {task.title}
                              </h3>
                           </div>

                           <div className="flex items-center gap-12 w-full md:w-auto">
                              <div className="flex flex-col items-start min-w-[120px]">
                                 <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 leading-none">TIME SENSITIVITY</span>
                                 <div className={`flex items-center gap-1.5 text-sm font-bold ${task.delay.includes('overdue') ? 'text-rose-400' : task.delay.includes('AI') ? 'text-indigo-400' : 'text-slate-400'}`}>
                                    {task.delay.includes('AI') ? <ShieldAlert size={14} className="animate-pulse" /> : <Clock size={14} />}
                                    {task.delay}
                                 </div>
                              </div>

                              <div className="flex-1 md:flex-initial flex items-center justify-end gap-2">
                                 <button 
                                    onClick={() => completeTask(task.id)}
                                    className="px-6 py-2.5 rounded-xl bg-white text-slate-950 text-sm font-black hover:bg-slate-200 transition-all shadow-xl shadow-white/5 whitespace-nowrap flex items-center gap-2 group/btn"
                                 >
                                    <CheckCircle size={16} className="group-hover/btn:scale-110 transition-transform" />
                                    Complete
                                 </button>
                                 <button className="p-2.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition-all">
                                    <MoreVertical size={18} />
                                 </button>
                              </div>
                           </div>
                        </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center p-20 bg-slate-900/30 rounded-3xl border border-slate-800/50 border-dashed">
                 <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-500 mb-4">
                    <CheckCircle2 size={32} />
                 </div>
                 <h4 className="text-xl font-bold text-white mb-2">Queue is Clear</h4>
                 <p className="text-slate-500">No tasks found matching your current filter.</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Activity & Collaboration Sidebar */}
        <div className="xl:col-span-1">
           <GlassCard className="p-6 h-full border-slate-800/50 sticky top-24">
              <h3 className="text-sm font-black text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                 Real-time Collaboration
              </h3>
              
              <div className="space-y-6">
                 {[
                   { user: 'Sarah J.', msg: '@Praneeth Invoice v2 check?', time: '2m' },
                   { user: 'AI Assistant', msg: 'Bottleneck detected in HR.', time: '10m', ai: true },
                   { user: 'Mike R.', msg: 'Approved the tech laptops.', time: '1h' }
                 ].map((chat, i) => (
                   <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-[10px] text-white flex-shrink-0">
                         {chat.user.charAt(0)}
                      </div>
                      <div>
                         <p className="text-xs font-bold text-slate-200 mb-0.5">{chat.user} <span className="text-slate-600 font-medium ml-2">{chat.time} ago</span></p>
                         <p className={`text-xs ${chat.ai ? 'text-indigo-400 italic' : 'text-slate-400'} leading-relaxed`}>{chat.msg}</p>
                      </div>
                   </div>
                 ))}
              </div>

              <div className="mt-12 pt-6 border-t border-slate-800">
                 <div className="relative">
                    <textarea 
                       placeholder="Type @mention to collaborate..." 
                       className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-indigo-500/50 min-h-[100px] resize-none"
                    ></textarea>
                    <button className="absolute bottom-3 right-3 p-2 bg-indigo-600 rounded-lg text-white shadow-lg shadow-indigo-600/30">
                       <ArrowRight size={14} />
                    </button>
                 </div>
              </div>
           </GlassCard>
        </div>
      </div>


      {/* AI Performance Insight Section */}
      <div className="mt-12 p-8 rounded-3xl bg-indigo-600/5 border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="flex gap-6 items-center">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-2xl shadow-indigo-600/40">
               <ShieldAlert size={32} className="text-white" />
            </div>
            <div>
               <h3 className="text-xl font-black text-white mb-1">Queue Intelligence Active</h3>
               <p className="text-slate-400 text-sm max-w-md">Our AI has predicted 4 more tasks arriving shortly based on last month's patterns. Suggesting early delegation to optimize your workload.</p>
            </div>
         </div>
         <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold shadow-xl shadow-indigo-600/20 flex items-center gap-2 transition-all">
            Review Recommendations <ArrowRight size={18} />
         </button>
      </div>
    </div>
  );
};
