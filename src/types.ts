export type ConnectionType = 'harmony' | 'friction' | 'surprise';
export type NodeSide = 'a' | 'b' | 'bridge';

export interface ConceptNode {
  id: string;
  label: string;
  side: NodeSide;
  connectionType?: ConnectionType;
  description: string;
  group: number;
}

export interface ConceptLink {
  source: string;
  target: string;
  type: ConnectionType;
  label: string;
  reason: string;
  sources: Source[];
}

export interface Source {
  title: string;
  url: string;
}

export interface GraphData {
  nodes: ConceptNode[];
  links: ConceptLink[];
}
