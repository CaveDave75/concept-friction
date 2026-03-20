import { X, ExternalLink, Zap, Heart, Sparkles, Link2 } from 'lucide-react';
import type { ConceptNode, ConceptLink, ConnectionType } from '../types';

interface DetailPanelProps {
  node: ConceptNode | null;
  link: ConceptLink | null;
  allLinks: ConceptLink[];
  onClose: () => void;
}

const TYPE_CONFIG: Record<ConnectionType, { label: string; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  harmony: {
    label: 'Harmonie',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/30',
    icon: <Heart className="w-4 h-4" />,
  },
  friction: {
    label: 'Reibung',
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    icon: <Zap className="w-4 h-4" />,
  },
  surprise: {
    label: 'Überraschung',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    icon: <Sparkles className="w-4 h-4" />,
  },
};

const SIDE_LABELS: Record<string, { label: string; color: string }> = {
  a: { label: 'Künstliche Intelligenz', color: 'text-blue-400' },
  b: { label: 'Dachdecker', color: 'text-orange-400' },
  bridge: { label: 'Brücke', color: 'text-purple-400' },
};

function LinkDetail({ link }: { link: ConceptLink }) {
  const config = TYPE_CONFIG[link.type];
  return (
    <div className={`${config.bg} ${config.border} border rounded-lg p-4 space-y-3`}>
      <div className="flex items-center gap-2">
        <span className={config.color}>{config.icon}</span>
        <span className={`text-sm font-semibold uppercase tracking-wider ${config.color}`}>
          {config.label}
        </span>
      </div>
      <h4 className="text-white font-medium">{link.label}</h4>
      <p className="text-slate-300 text-sm leading-relaxed">{link.reason}</p>
      {link.sources.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-700/50">
          <h5 className="text-xs uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-1">
            <Link2 className="w-3 h-3" /> Quellen
          </h5>
          {link.sources.map((source, i) => (
            <a
              key={i}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-slate-800/50 hover:bg-slate-700/50 p-2.5 rounded border border-slate-700 hover:border-slate-500 transition-colors group text-sm"
            >
              <span className="text-slate-300 truncate pr-2">{source.title}</span>
              <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-blue-400 shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function DetailPanel({ node, link, allLinks, onClose }: DetailPanelProps) {
  const isOpen = node !== null || link !== null;

  if (link && !node) {
    // Show single link detail
    return (
      <div
        className={`absolute right-0 top-0 h-full w-full sm:w-[28rem] bg-slate-900/95 backdrop-blur-xl border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out z-40 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <h2 className="text-lg font-bold text-white">Verbindung</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          <LinkDetail link={link} />
        </div>
      </div>
    );
  }

  if (!node) return null;

  const sideInfo = SIDE_LABELS[node.side];
  const relatedLinks = allLinks.filter(
    (l) =>
      (typeof l.source === 'string' ? l.source : (l.source as ConceptNode).id) === node.id ||
      (typeof l.target === 'string' ? l.target : (l.target as ConceptNode).id) === node.id
  ).filter(l => l.sources && l.sources.length > 0);

  return (
    <div
      className={`absolute right-0 top-0 h-full w-full sm:w-[28rem] bg-slate-900/95 backdrop-blur-xl border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out z-40 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white leading-tight">{node.label}</h2>
          <p className={`text-sm mt-1 ${sideInfo.color}`}>
            {node.side === 'bridge' && node.connectionType
              ? `${TYPE_CONFIG[node.connectionType].label} — Brücke`
              : sideInfo.label}
          </p>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <X className="w-5 h-5 text-slate-400" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* Description */}
        <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
          <p className="text-slate-200 leading-relaxed">{node.description}</p>
        </div>

        {/* Related connections */}
        {relatedLinks.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-500">
              Verbindungen ({relatedLinks.length})
            </h3>
            {relatedLinks.map((l, i) => (
              <LinkDetail key={i} link={l} />
            ))}
          </div>
        )}

        {relatedLinks.length === 0 && (
          <p className="text-slate-500 text-sm italic">
            Keine direkten Brücken-Verbindungen. Klicke auf eine Verbindungslinie im Graph für Details.
          </p>
        )}
      </div>
    </div>
  );
}
