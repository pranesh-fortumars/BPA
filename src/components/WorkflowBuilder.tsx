import React, { useState, useCallback } from 'react';
import ReactFlow, { 
  addEdge, 
  Background, 
  Controls, 
  MiniMap, 
  Panel,
  useNodesState,
  useEdgesState,
  MarkerType,
  Handle,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { 
  Zap, 
  Play, 
  Pause, 
  Save, 
  Settings, 
  Plus,
  Clock,
  UserCheck,
  Mail,
  Database,
  ArrowRight
} from 'lucide-react';
import { GlassCard } from './GlassCard';

// Custom Node Types
interface CustomNodeData {
  label: string;
  type: string;
  description: string;
  icon?: React.ElementType;
}

interface CustomNodeProps {
  data: CustomNodeData;
  selected: boolean;
}

const CustomNode = ({ data, selected }: CustomNodeProps) => {
  const Icon = data.icon || Zap;
  
  return (
    <div className={`p-4 rounded-xl border-2 backdrop-blur-md transition-all ${selected ? 'border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)] bg-indigo-500/10' : 'border-slate-700 bg-slate-900/80 hover:border-slate-500'} min-w-[200px]`}>
      <Handle type="target" position={Position.Top} className="!w-3 !h-3 !bg-indigo-500 !border-slate-900" />
      
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-indigo-600/20 text-indigo-400`}>
          <Icon size={20} />
        </div>
        <div>
          <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest">{data.type}</p>
          <p className="text-sm font-bold text-white">{data.label}</p>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-slate-700/50">
        <p className="text-[10px] text-slate-500">{data.description}</p>
      </div>

      <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !bg-indigo-500 !border-slate-900" />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  { 
    id: '1', 
    type: 'custom',
    data: { 
      label: 'Invoice Received', 
      type: 'Trigger', 
      description: 'System detects new PDF in Gmail', 
      icon: Mail 
    }, 
    position: { x: 250, y: 50 } 
  },
  { 
    id: '2', 
    type: 'custom',
    data: { 
      label: 'OCR Processing', 
      type: 'AI Action', 
      description: 'Extract line items & vendor data', 
      icon: Zap 
    }, 
    position: { x: 250, y: 200 } 
  },
  { 
    id: '3', 
    type: 'custom',
    data: { 
      label: 'Manager Approval', 
      type: 'Human Task', 
      description: 'Wait for department head sign-off', 
      icon: UserCheck 
    }, 
    position: { x: 250, y: 350 } 
  },
  { 
    id: '4', 
    type: 'custom',
    data: { 
      label: 'Update SAP', 
      type: 'Integration', 
      description: 'Post entry to ERP system', 
      icon: Database 
    }, 
    position: { x: 250, y: 500 } 
  },
];

const initialEdges = [
  { 
    id: 'e1-2', 
    source: '1', 
    target: '2', 
    label: 'auto', 
    animated: true, 
    markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
    style: { stroke: '#6366f1', strokeWidth: 2 }
  },
  { 
    id: 'e2-3', 
    source: '2', 
    target: '3', 
    markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
    style: { stroke: '#6366f1', strokeWidth: 2 }
  },
  { 
    id: 'e3-4', 
    source: '3', 
    target: '4', 
    markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
    style: { stroke: '#6366f1', strokeWidth: 2 }
  },
];

export const WorkflowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback((params: any) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const addNode = (type: string = 'Action') => {
     const id = (nodes.length + 1).toString();
     const newNode = {
        id,
        type: 'custom',
        data: { 
          label: `New ${type} Step`, 
          type, 
          description: `Automatically created ${type.toLowerCase()} node`, 
          icon: type === 'Trigger' ? Clock : type === 'Approval' ? UserCheck : type === 'Email' ? Mail : type === 'DB' ? Database : Zap 
        },
        position: { x: 250, y: nodes.length * 150 + 50 }
     };
     setNodes((nds) => nds.concat(newNode));
  };

  const saveWorkflow = () => {
     alert('Workflow configuration saved and synchronized with enterprise backend.');
  };

  return (
    <div className="h-[calc(100vh-180px)] w-full rounded-3xl border border-slate-800 bg-slate-900/50 overflow-hidden relative group">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#1e293b" gap={20} />
        <Controls className="!bg-slate-800 !border-slate-700 !fill-white" />
        <MiniMap 
            className="!bg-slate-900/90 !border-slate-800" 
            maskColor="rgba(15, 23, 42, 0.6)"
            nodeColor={(n) => '#6366f1'}
        />
        
        <Panel position="top-right" className="flex gap-2">
           <button 
             onClick={() => addNode()}
             className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold text-white shadow-xl shadow-indigo-600/20 transition-all active:scale-95"
           >
              <Plus size={16} /> Add Step
           </button>
           <button 
             onClick={saveWorkflow}
             className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold text-white border border-slate-700 transition-all active:scale-95"
           >
              <Save size={16} /> Save Workflow
           </button>
        </Panel>

        <Panel position="top-left">
           <div className="flex items-center gap-2 px-4 py-3 bg-slate-950/80 backdrop-blur-md rounded-xl border border-slate-800 text-xs text-white">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              Live Simulation Mode
           </div>
        </Panel>
      </ReactFlow>

      {/* Floating Toolbar Sidebar */}
      <div className="absolute right-6 top-24 bottom-6 w-20 flex flex-col gap-4 py-6 bg-slate-950/80 backdrop-blur-md rounded-2xl border border-slate-800 items-center overflow-y-auto">
         <PanelIconButton icon={Plus} label="New" onClick={() => addNode()} />
         <div className="w-8 h-[1px] bg-slate-800 mx-auto"></div>
         <PanelIconButton icon={Clock} label="Trigger" onClick={() => addNode('Trigger')} />
         <PanelIconButton icon={UserCheck} label="Approval" onClick={() => addNode('Approval')} />
         <PanelIconButton icon={Mail} label="Email" onClick={() => addNode('Email')} />
         <PanelIconButton icon={Database} label="DB" onClick={() => addNode('DB')} />
         <div className="mt-auto">
            <PanelIconButton icon={Settings} label="Config" onClick={() => alert('Configuration panel active.')} />
         </div>
      </div>
    </div>
  );
};

interface PanelIconButtonProps {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
}

const PanelIconButton = ({ icon: Icon, label, onClick }: PanelIconButtonProps) => (
  <button 
    onClick={onClick}
    className="group relative w-12 h-12 flex items-center justify-center rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all"
  >
    <Icon size={20} />
    <span className="absolute right-full mr-4 px-2 py-1 rounded bg-slate-800 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        Add {label}
    </span>
  </button>
);
