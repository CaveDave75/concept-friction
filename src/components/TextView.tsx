import { Heart, Zap, Sparkles, ExternalLink, Link2, ArrowRight } from 'lucide-react';
import { dachdeckerKIData } from '../data/dachdeckerKI';
import type { ConceptLink, ConnectionType } from '../types';

const SECTION_CONFIG: Record<ConnectionType, { title: string; subtitle: string; icon: React.ReactNode; color: string; bg: string; border: string; accent: string }> = {
  harmony: {
    title: 'Harmonien',
    subtitle: 'Wo KI und Dachdeckerhandwerk sich gegenseitig stärken',
    icon: <Heart className="w-5 h-5" />,
    color: 'text-green-400',
    bg: 'bg-green-500/5',
    border: 'border-green-500/20',
    accent: 'bg-green-500',
  },
  friction: {
    title: 'Reibungen',
    subtitle: 'Wo Spannungen und Widersprüche entstehen',
    icon: <Zap className="w-5 h-5" />,
    color: 'text-red-400',
    bg: 'bg-red-500/5',
    border: 'border-red-500/20',
    accent: 'bg-red-500',
  },
  surprise: {
    title: 'Überraschungen',
    subtitle: 'Unerwartete Verbindungen zwischen beiden Welten',
    icon: <Sparkles className="w-5 h-5" />,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/5',
    border: 'border-yellow-500/20',
    accent: 'bg-yellow-500',
  },
};

function getNodeLabel(id: string): string {
  const node = dachdeckerKIData.nodes.find(n => n.id === id);
  return node?.label || id;
}

function LinkCard({ link, accent }: { link: ConceptLink; accent: string }) {
  const sourceLabel = typeof link.source === 'string' ? getNodeLabel(link.source) : link.source.id;
  const targetLabel = typeof link.target === 'string' ? getNodeLabel(link.target) : link.target.id;

  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 hover:border-slate-600 transition-colors">
      {/* Connection path */}
      <div className="flex items-center gap-2 mb-3 text-sm text-slate-400">
        <span className="font-medium text-slate-200">{sourceLabel}</span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        <span className="font-medium text-slate-200">{targetLabel}</span>
      </div>

      {/* Title */}
      <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${accent} shrink-0`} />
        {link.label}
      </h4>

      {/* Reason */}
      <p className="text-slate-300 text-sm leading-relaxed mb-4">{link.reason}</p>

      {/* Sources */}
      {link.sources.length > 0 && (
        <div className="space-y-1.5">
          <h5 className="text-xs uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-1">
            <Link2 className="w-3 h-3" /> Quellen
          </h5>
          {link.sources.map((source, i) => (
            <a
              key={i}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between bg-slate-900/50 hover:bg-slate-700/50 p-2.5 rounded-lg border border-slate-700/50 hover:border-slate-500 transition-colors group text-sm"
            >
              <span className="text-slate-400 group-hover:text-slate-200 truncate pr-2">{source.title}</span>
              <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-blue-400 shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function Section({ type }: { type: ConnectionType }) {
  const config = SECTION_CONFIG[type];
  const links = dachdeckerKIData.links.filter(l => l.type === type && l.sources.length > 0);

  if (links.length === 0) return null;

  return (
    <section className={`${config.bg} ${config.border} border rounded-2xl p-6`}>
      <div className="flex items-center gap-3 mb-1">
        <span className={config.color}>{config.icon}</span>
        <h2 className={`text-xl font-bold ${config.color}`}>{config.title}</h2>
        <span className="text-slate-500 text-sm">({links.length})</span>
      </div>
      <p className="text-slate-400 text-sm mb-6 ml-8">{config.subtitle}</p>
      <div className="grid gap-4">
        {links.map((link, i) => (
          <LinkCard key={i} link={link} accent={config.accent} />
        ))}
      </div>
    </section>
  );
}

export default function TextView() {
  const totalBridgeLinks = dachdeckerKIData.links.filter(l => l.sources.length > 0).length;

  return (
    <div className="w-full h-full overflow-y-auto bg-slate-900">
      <div className="max-w-3xl mx-auto px-6 py-24 space-y-8">
        {/* Summary header */}
        <div className="text-center space-y-3 pb-4">
          <h1 className="text-3xl font-bold text-white">
            <span className="text-blue-400">Künstliche Intelligenz</span>
            <span className="text-slate-500 mx-3">meets</span>
            <span className="text-orange-400">Dachdecker</span>
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto">
            {totalBridgeLinks} Verbindungen gefunden — Harmonien, Reibungen und überraschende Brücken zwischen zwei scheinbar fremden Welten.
          </p>
        </div>

        <Section type="harmony" />
        <Section type="friction" />
        <Section type="surprise" />

        {/* Footer */}
        <div className="text-center text-slate-600 text-xs pt-8 pb-4">
          Concept Friction — Verbindungen sichtbar machen
        </div>
      </div>
    </div>
  );
}
