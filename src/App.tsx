import { useState, useEffect, useRef } from 'react';
import { Zap, Heart, Sparkles, Network, FileText, Box, Download, ChevronDown, FileJson } from 'lucide-react';
import Graph3D from './components/Graph3D';
import DetailPanel from './components/DetailPanel';
import TextView from './components/TextView';
import { dachdeckerKIData } from './data/dachdeckerKI';
import { exportMarkdown, exportJSON } from './utils/export';
import type { ConceptNode, ConceptLink } from './types';

function App() {
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [selectedNode, setSelectedNode] = useState<ConceptNode | null>(null);
  const [selectedLink, setSelectedLink] = useState<ConceptLink | null>(null);
  const [viewMode, setViewMode] = useState<'graph' | 'text'>('graph');
  const [showExportMenu, setShowExportMenu] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const [conceptA] = useState('Künstliche Intelligenz');
  const [conceptB] = useState('Dachdecker');

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNodeClick = (node: ConceptNode) => {
    setSelectedLink(null);
    setSelectedNode(node);
  };

  const handleLinkClick = (link: ConceptLink) => {
    setSelectedNode(null);
    setSelectedLink(link);
  };

  const handleClosePanel = () => {
    setSelectedNode(null);
    setSelectedLink(null);
  };

  // Stats
  const harmonyCount = dachdeckerKIData.links.filter(l => l.type === 'harmony' && l.sources.length > 0).length;
  const frictionCount = dachdeckerKIData.links.filter(l => l.type === 'friction').length;
  const surpriseCount = dachdeckerKIData.links.filter(l => l.type === 'surprise').length;

  return (
    <div className="relative w-screen h-screen bg-slate-900 text-slate-100 font-sans overflow-hidden">
      {/* Content Area */}
      <div className="absolute inset-0 z-0">
        {viewMode === 'graph' ? (
          <Graph3D
            data={dachdeckerKIData}
            width={dimensions.width}
            height={dimensions.height}
            onNodeClick={handleNodeClick}
            onLinkClick={handleLinkClick}
          />
        ) : (
          <TextView />
        )}
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 w-full p-4 z-20 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto">
          <div className="flex flex-col md:flex-row items-center gap-3">
            {/* Logo */}
            <div className="flex items-center gap-2 bg-slate-800/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-700 shadow-xl">
              <Network className="text-cyan-400 w-5 h-5" />
              <h1 className="text-base font-bold tracking-tight text-white">Concept Friction</h1>
            </div>

            {/* Two Input Fields */}
            <div className="flex-1 flex items-center gap-2 w-full">
              <div className="flex-1 relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50" />
                <input
                  type="text"
                  value={conceptA}
                  readOnly
                  className="w-full bg-slate-800/90 backdrop-blur-md text-white pl-8 pr-4 py-2.5 rounded-xl border border-blue-500/30 focus:outline-none text-sm"
                />
              </div>

              <div className="text-2xl font-light text-slate-500 select-none">&times;</div>

              <div className="flex-1 relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50" />
                <input
                  type="text"
                  value={conceptB}
                  readOnly
                  className="w-full bg-slate-800/90 backdrop-blur-md text-white pl-8 pr-4 py-2.5 rounded-xl border border-orange-500/30 focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-slate-800/90 backdrop-blur-md rounded-xl border border-slate-700 p-1 shadow-xl">
              <button
                onClick={() => setViewMode('graph')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'graph' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                title="3D Graph"
              >
                <Box className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('text')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'text' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                title="Text-Ansicht"
              >
                <FileText className="w-5 h-5" />
              </button>
            </div>

            {/* Export */}
            <div className="relative" ref={exportMenuRef}>
              <button
                onClick={() => setShowExportMenu(!showExportMenu)}
                className="flex items-center gap-1.5 bg-slate-800/90 backdrop-blur-md text-slate-200 px-3 py-2 rounded-xl border border-slate-700 shadow-xl hover:bg-slate-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">Export</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showExportMenu ? 'rotate-180' : ''}`} />
              </button>
              {showExportMenu && (
                <div className="absolute right-0 top-full mt-2 w-44 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
                  <button
                    onClick={() => { exportMarkdown(conceptA, conceptB); setShowExportMenu(false); }}
                    className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-slate-700 transition-colors text-sm"
                  >
                    <FileText className="w-4 h-4 text-cyan-400" /> Markdown
                  </button>
                  <button
                    onClick={() => { exportJSON(conceptA, conceptB); setShowExportMenu(false); }}
                    className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-slate-700 transition-colors border-t border-slate-700 text-sm"
                  >
                    <FileJson className="w-4 h-4 text-yellow-400" /> JSON
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex items-center justify-center gap-6 mt-3">
            <div className="flex items-center gap-1.5 text-xs bg-slate-800/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700">
              <Heart className="w-3 h-3 text-green-400" />
              <span className="text-green-400 font-medium">{harmonyCount}</span>
              <span className="text-slate-400">Harmonien</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs bg-slate-800/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700">
              <Zap className="w-3 h-3 text-red-400" />
              <span className="text-red-400 font-medium">{frictionCount}</span>
              <span className="text-slate-400">Reibungen</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs bg-slate-800/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700">
              <Sparkles className="w-3 h-3 text-yellow-400" />
              <span className="text-yellow-400 font-medium">{surpriseCount}</span>
              <span className="text-slate-400">Überraschungen</span>
            </div>
          </div>
        </div>
      </div>

      {/* Legend (only in graph mode) */}
      {viewMode === 'graph' && (
        <div className="absolute bottom-4 left-4 z-10 bg-slate-800/60 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-xs space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-slate-300">Künstliche Intelligenz</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-slate-300">Dachdecker</span>
          </div>
          <div className="h-px bg-slate-700 my-1" />
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-slate-300">Harmonie</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-slate-300">Reibung</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-slate-300">Überraschung</span>
          </div>
        </div>
      )}

      {/* Detail Panel (only in graph mode) */}
      {viewMode === 'graph' && (
        <DetailPanel
          node={selectedNode}
          link={selectedLink}
          allLinks={dachdeckerKIData.links}
          onClose={handleClosePanel}
        />
      )}
    </div>
  );
}

export default App;
