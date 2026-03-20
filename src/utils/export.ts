import { dachdeckerKIData } from '../data/dachdeckerKI';
import type { ConceptLink, ConnectionType } from '../types';

function getNodeLabel(id: string): string {
  const node = dachdeckerKIData.nodes.find(n => n.id === id);
  return node?.label || id;
}

function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function linksByType(type: ConnectionType): ConceptLink[] {
  return dachdeckerKIData.links.filter(l => l.type === type && l.sources.length > 0);
}

function renderLinkMD(link: ConceptLink): string {
  const src = typeof link.source === 'string' ? getNodeLabel(link.source) : '';
  const tgt = typeof link.target === 'string' ? getNodeLabel(link.target) : '';
  let md = `### ${link.label}\n`;
  md += `**${src} → ${tgt}**\n\n`;
  md += `${link.reason}\n\n`;
  if (link.sources.length > 0) {
    md += `**Quellen:**\n`;
    for (const s of link.sources) {
      md += `- [${s.title}](${s.url})\n`;
    }
    md += `\n`;
  }
  return md;
}

export function exportMarkdown(conceptA: string, conceptB: string) {
  const date = new Date().toLocaleDateString('de-DE');
  let md = `# Concept Friction: ${conceptA} × ${conceptB}\n\n`;
  md += `> Analyse erstellt am ${date}\n\n`;

  const sections: { type: ConnectionType; emoji: string; title: string }[] = [
    { type: 'harmony', emoji: '🟢', title: 'Harmonien' },
    { type: 'friction', emoji: '🔴', title: 'Reibungen' },
    { type: 'surprise', emoji: '🟡', title: 'Überraschungen' },
  ];

  for (const section of sections) {
    const links = linksByType(section.type);
    if (links.length === 0) continue;
    md += `---\n\n## ${section.emoji} ${section.title} (${links.length})\n\n`;
    for (const link of links) {
      md += renderLinkMD(link);
    }
  }

  md += `---\n\n*Erstellt mit Concept Friction*\n`;

  const filename = `concept-friction-${conceptA.toLowerCase().replace(/\s+/g, '-')}-${conceptB.toLowerCase().replace(/\s+/g, '-')}.md`;
  downloadFile(md, filename, 'text/markdown');
}

export function exportJSON(conceptA: string, conceptB: string) {
  const exportData = {
    meta: {
      tool: 'Concept Friction',
      date: new Date().toISOString(),
      conceptA,
      conceptB,
    },
    nodes: dachdeckerKIData.nodes,
    connections: {
      harmony: linksByType('harmony'),
      friction: linksByType('friction'),
      surprise: linksByType('surprise'),
    },
  };

  const filename = `concept-friction-${conceptA.toLowerCase().replace(/\s+/g, '-')}-${conceptB.toLowerCase().replace(/\s+/g, '-')}.json`;
  downloadFile(JSON.stringify(exportData, null, 2), filename, 'application/json');
}
