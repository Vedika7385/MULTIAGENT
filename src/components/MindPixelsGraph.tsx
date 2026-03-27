
import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { Layers, Maximize2, X, Tag, Link2, Cpu, Globe, Database, Search } from 'lucide-react';

interface MindPixelsGraphProps {
  isProcessing: boolean;
}

interface GraphNode {
  id: string;
  group: 'source' | 'claim' | 'agent';
  label: string;
  val: number;
  // runtime positions added by force-graph
  x?: number;
  y?: number;
}

interface GraphLink {
  source: string;
  target: string;
  type: 'support' | 'contradict' | 'neutral';
}

// ---------- Static node metadata for the detail panel ----------
const NODE_META: Record<string, {
  description: string;
  connections: number;
  status: string;
  confidence: string;
  tags: string[];
  icon: React.ReactNode;
}> = {
  Claim: {
    description: 'The primary investigation target. All agents analyze evidence relative to this root claim node.',
    connections: 3,
    status: 'Under Evaluation',
    confidence: '—',
    tags: ['Root', 'Verification Target', 'Hypothesis'],
    icon: <Tag size={18} />,
  },
  Agent1: {
    description: 'Performs distributed web crawls using optimised query heuristics to discover relevant content.',
    connections: 3,
    status: 'Active',
    confidence: '91%',
    tags: ['Heuristic Search', 'Crawler', 'High-Priority'],
    icon: <Search size={18} />,
  },
  Agent2: {
    description: 'Retrieves structured data from APIs and archives, normalises schemas for consumption.',
    connections: 2,
    status: 'Active',
    confidence: '84%',
    tags: ['Retrieval', 'API Adapter', 'Schema-Normaliser'],
    icon: <Cpu size={18} />,
  },
  Agent3: {
    description: 'Scores retrieved evidence using Bayesian priors and semantic contradiction detection.',
    connections: 2,
    status: 'Active',
    confidence: '78%',
    tags: ['Scoring', 'Bayesian', 'NLP'],
    icon: <Link2 size={18} />,
  },
  Src1: {
    description: 'Curated public dataset aggregating real-time government and NGO released information.',
    connections: 1,
    status: 'Indexed',
    confidence: '95%',
    tags: ['Public', 'Government', 'High-Trust'],
    icon: <Database size={18} />,
  },
  Src2: {
    description: 'External REST API endpoint providing live structured data feeds on the topic domain.',
    connections: 1,
    status: 'Indexed',
    confidence: '88%',
    tags: ['API', 'Live Feed', 'Structured'],
    icon: <Globe size={18} />,
  },
  Src3: {
    description: 'Social media firehose sample; flagged for potential bias due to high sentiment variance.',
    connections: 1,
    status: 'Flagged',
    confidence: '42%',
    tags: ['Social Media', 'High Variance', 'Caution'],
    icon: <Globe size={18} />,
  },
  Src4: {
    description: 'Peer-reviewed academic paper with corroborated findings. Highest credibility weight.',
    connections: 1,
    status: 'Verified',
    confidence: '97%',
    tags: ['Academic', 'Peer-Reviewed', 'High-Trust'],
    icon: <Database size={18} />,
  },
};

const GROUP_COLOR: Record<string, { bg: string; text: string; badge: string }> = {
  claim: { bg: '#3b82f6', text: 'text-blue-600', badge: 'bg-blue-50 text-blue-600 border-blue-100' },
  agent: { bg: '#6366f1', text: 'text-indigo-600', badge: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
  source: { bg: '#64748b', text: 'text-slate-600', badge: 'bg-slate-50 text-slate-600 border-slate-200' },
};

// ---------- Node detail panel ----------
const NodeDetailPanel: React.FC<{ node: GraphNode; onClose: () => void }> = ({ node, onClose }) => {
  const meta = NODE_META[node.id];
  const colors = GROUP_COLOR[node.group];

  if (!meta) return null;

  const statusColor =
    meta.status === 'Flagged' ? 'bg-amber-50 text-amber-600 border-amber-100' :
    meta.status === 'Verified' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
    meta.status === 'Active' ? 'bg-blue-50 text-blue-600 border-blue-100' :
    'bg-slate-50 text-slate-500 border-slate-200';

  return (
    <div className="absolute top-4 right-4 w-80 z-50 animate-in slide-in-from-right-4 fade-in duration-300">
      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10 overflow-hidden">
        {/* Header strip */}
        <div className="px-5 py-4 flex items-center justify-between border-b border-slate-100"
             style={{ borderTop: `3px solid ${colors.bg}` }}>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-50 border border-slate-100" style={{ color: colors.bg }}>
              {meta.icon}
            </div>
            <div>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">{node.group}</p>
              <h4 className="text-sm font-black text-slate-800 tracking-tight leading-tight">{node.label}</h4>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-50 border border-slate-100 text-slate-400
                       hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-all"
          >
            <X size={14} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* Description */}
          <p className="text-[12px] text-slate-500 font-medium leading-relaxed">{meta.description}</p>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-lg font-black text-slate-800 tracking-tighter leading-none">{meta.connections}</span>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-1 text-center">LINKS</span>
            </div>
            <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-base font-black text-slate-800 tracking-tighter leading-none">{meta.confidence}</span>
              <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 mt-1 text-center">CONFIDENCE</span>
            </div>
            <div className={`flex flex-col items-center justify-center p-3 rounded-xl border ${statusColor}`}>
              <span className="text-[9px] font-black text-center leading-tight">{meta.status}</span>
            </div>
          </div>

          {/* Tags */}
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400 mb-2.5">Entity Tags</p>
            <div className="flex flex-wrap gap-2">
              {meta.tags.map(tag => (
                <span
                  key={tag}
                  className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider border ${colors.badge}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* UUID-style ID */}
          <div className="pt-2 border-t border-slate-100">
            <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-300 mb-1">Node Identifier</p>
            <p className="text-[10px] font-mono text-slate-400 tracking-tight">
              {`node::${node.id.toLowerCase()}-${Math.random().toString(36).slice(2, 8)}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- Main Graph Component ----------
export const MindPixelsGraph: React.FC<MindPixelsGraphProps> = ({ isProcessing }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fgRef = useRef<any>(undefined);
  const [showLabels, setShowLabels] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 0, height: 400 });
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const data = useMemo(() => {
    const nodes: GraphNode[] = [
      { id: 'Claim',  group: 'claim',  label: 'Primary Investigation', val: 15 },
      { id: 'Agent1', group: 'agent',  label: 'SearchAgent Alpha',      val: 10 },
      { id: 'Agent2', group: 'agent',  label: 'RetrievalAgent Beta',    val: 10 },
      { id: 'Agent3', group: 'agent',  label: 'ScoringAgent Gamma',     val: 10 },
      { id: 'Src1',   group: 'source', label: 'Public Database',        val: 7 },
      { id: 'Src2',   group: 'source', label: 'API Endpoint',           val: 7 },
      { id: 'Src3',   group: 'source', label: 'Social Media',           val: 7 },
      { id: 'Src4',   group: 'source', label: 'Academic Paper',         val: 7 },
    ];
    const links: GraphLink[] = [
      { source: 'Agent1', target: 'Claim',  type: 'support'    },
      { source: 'Agent2', target: 'Claim',  type: 'neutral'    },
      { source: 'Agent3', target: 'Claim',  type: 'contradict' },
      { source: 'Src1',   target: 'Agent2', type: 'support'    },
      { source: 'Src2',   target: 'Agent1', type: 'support'    },
      { source: 'Src3',   target: 'Agent1', type: 'contradict' },
      { source: 'Src4',   target: 'Agent3', type: 'support'    },
    ];
    return { nodes, links };
  }, []);

  useEffect(() => {
    if (fgRef.current) {
      fgRef.current.d3Force('charge')?.strength(isProcessing ? -200 : -100);
      fgRef.current.d3Force('link')?.distance(isProcessing ? 80 : 120);
      if (isProcessing) fgRef.current.d3ReheatSimulation();
    }
  }, [isProcessing]);

  useEffect(() => {
    const observer = new ResizeObserver(entries => {
      for (const entry of entries) {
        setDimensions({ width: entry.contentRect.width, height: entry.contentRect.height });
      }
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const getLinkColor = (link: any) => {
    switch (link.type) {
      case 'support':    return '#10b981';
      case 'contradict': return '#ef4444';
      default:           return '#94a3b8';
    }
  };

  const getNodeColor = (node: any) => {
    if (selectedNode && node.id === selectedNode.id) return '#f59e0b'; // highlight selected
    switch (node.group) {
      case 'claim':  return '#3b82f6';
      case 'agent':  return '#6366f1';
      default:       return '#94a3b8';
    }
  };

  const handleNodeClick = useCallback((node: any) => {
    // Toggle: click same node again to close
    setSelectedNode(prev => prev?.id === node.id ? null : node as GraphNode);
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Toolbar */}
      <div className="px-5 py-3 flex items-center justify-between border-b border-slate-100 bg-white/60 shrink-0">
        <div className="flex items-center gap-3">
          <Layers size={15} className="text-blue-500" />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Neural Graph Engine</span>
          {selectedNode && (
            <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-100 text-[9px] font-black text-amber-600 uppercase tracking-widest animate-pulse">
              Node Selected
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowLabels(!showLabels)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border
              ${showLabels ? 'bg-blue-50 border-blue-100 text-blue-600' : 'bg-white border-slate-200 text-slate-400'}`}
          >
            Labels: {showLabels ? 'ON' : 'OFF'}
          </button>
          <button className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 hover:text-slate-700 shadow-sm">
            <Maximize2 size={14} />
          </button>
        </div>
      </div>

      {/* Canvas + Overlay */}
      <div ref={containerRef} className="flex-1 relative cursor-crosshair">
        {dimensions.width > 0 && (
          <ForceGraph2D
            ref={fgRef}
            width={dimensions.width}
            height={dimensions.height}
            graphData={data}
            nodeLabel={() => ''}  // disable native tooltip, we use the panel
            nodeColor={getNodeColor}
            onNodeClick={handleNodeClick}
            nodeCanvasObject={(node: any, ctx, globalScale) => {
              const isSelected = selectedNode?.id === node.id;
              const radius = isSelected ? 8 : 5;
              const color = getNodeColor(node);

              // Selection glow ring
              if (isSelected) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, radius + 5, 0, 2 * Math.PI, false);
                ctx.fillStyle = 'rgba(245,158,11,0.15)';
                ctx.fill();
              }

              // Processing pulse (claim node)
              if (isProcessing && node.group === 'claim') {
                ctx.beginPath();
                ctx.arc(node.x, node.y, 10 + Math.sin(Date.now() / 200) * 3, 0, 2 * Math.PI, false);
                ctx.strokeStyle = 'rgba(59,130,246,0.2)';
                ctx.lineWidth = 1.5;
                ctx.stroke();
              }

              // Main circle
              ctx.beginPath();
              ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);
              ctx.fillStyle = color;
              ctx.fill();
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = isSelected ? 2 : 1;
              ctx.stroke();

              // Label
              if (showLabels) {
                const label = node.label as string;
                const fontSize = Math.max(10, 12 / globalScale);
                ctx.font = `700 ${fontSize}px Inter, sans-serif`;
                const tw = ctx.measureText(label).width;
                const pad = 4;

                ctx.fillStyle = 'rgba(255,255,255,0.92)';
                ctx.beginPath();
                ctx.roundRect(node.x - tw / 2 - pad, node.y - radius - fontSize - pad, tw + pad * 2, fontSize + pad, 4);
                ctx.fill();

                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                ctx.fillStyle = '#0f172a';
                ctx.fillText(label, node.x, node.y - radius - 2);
              }
            }}
            linkColor={getLinkColor}
            linkWidth={(link: any) => (link.type !== 'neutral' ? 2 : 1)}
            linkDirectionalParticles={isProcessing ? 3 : 0}
            linkDirectionalParticleSpeed={() => 0.01}
            linkDirectionalParticleWidth={2}
            linkDirectionalParticleColor={getLinkColor}
            backgroundColor="#ffffff"
            d3AlphaDecay={0.01}
          />
        )}

        {/* Node Detail Panel */}
        {selectedNode && (
          <NodeDetailPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
        )}

        {/* Legend (bottom-left) */}
        <div className="absolute bottom-5 left-5 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm space-y-2.5 pointer-events-none">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 pb-1 border-b border-slate-100">Entity Relationships</p>
          {[
            { label: 'Supporting',    color: 'bg-emerald-500' },
            { label: 'Contradicting', color: 'bg-red-500'     },
            { label: 'Neutral',       color: 'bg-slate-300'   },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-2.5">
              <div className={`w-2 h-2 rounded-full ${item.color}`} />
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wide">{item.label}</span>
            </div>
          ))}
          <p className="text-[8px] text-slate-300 font-bold pt-1 border-t border-slate-100 uppercase tracking-widest">Click any node for details</p>
        </div>
      </div>
    </div>
  );
};
