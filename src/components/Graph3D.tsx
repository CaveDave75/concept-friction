import { useRef, useCallback, useMemo, useEffect } from 'react';
import ForceGraph3D from 'react-force-graph-3d';
import * as THREE from 'three';
import type { GraphData, ConceptNode, ConceptLink } from '../types';

// @ts-expect-error - unresolved types from three
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface Graph3DProps {
  data: GraphData;
  width: number;
  height: number;
  onNodeClick: (node: ConceptNode) => void;
  onLinkClick: (link: ConceptLink) => void;
}

const NODE_COLORS: Record<string, string> = {
  a: '#3b82f6',       // blau - KI
  b: '#f97316',       // orange - Dachdecker
  harmony: '#22c55e', // grün
  friction: '#ef4444', // rot
  surprise: '#eab308', // gelb
};

const LINK_COLORS: Record<string, string> = {
  harmony: '#22c55e',
  friction: '#ef4444',
  surprise: '#eab308',
};

function getNodeColor(node: ConceptNode): string {
  if (node.side === 'bridge' && node.connectionType) {
    return NODE_COLORS[node.connectionType];
  }
  return NODE_COLORS[node.side] || '#64748b';
}

function getLinkColor(link: ConceptLink): string {
  return LINK_COLORS[link.type] || '#475569';
}

function getLinkWidth(link: ConceptLink): number {
  // Bridge links are thicker
  if (link.sources && link.sources.length > 0) return 2.5;
  return 1;
}

export default function Graph3D({ data, width, height, onNodeClick, onLinkClick }: Graph3DProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fgRef = useRef<any>(null);

  // Add bloom post-processing
  useEffect(() => {
    if (fgRef.current) {
      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        1.5,  // strength
        0.4,  // radius
        0.85  // threshold
      );
      fgRef.current.postProcessingComposer().addPass(bloomPass);
    }
  }, [width, height]);

  const graphData = useMemo(() => ({
    nodes: data.nodes.map(n => ({ ...n })),
    links: data.links.map(l => ({ ...l })),
  }), [data]);

  const handleNodeClick = useCallback((node: ConceptNode) => {
    onNodeClick(node);
    // Fly camera to node
    if (fgRef.current) {
      const distance = 120;
      const distRatio = 1 + distance / Math.hypot(node.x || 0, node.y || 0, (node as unknown as { z: number }).z || 0);
      fgRef.current.cameraPosition(
        {
          x: (node.x || 0) * distRatio,
          y: (node.y || 0) * distRatio,
          z: ((node as unknown as { z: number }).z || 0) * distRatio,
        },
        node,
        1500
      );
    }
  }, [onNodeClick]);

  const handleLinkClick = useCallback((link: ConceptLink) => {
    onLinkClick(link);
  }, [onLinkClick]);

  const nodeThreeObject = useCallback((node: ConceptNode) => {
    const color = getNodeColor(node);
    const size = node.side === 'bridge' ? 6 : (node.id === 'ki' || node.id === 'dachdecker') ? 10 : 5;

    const group = new THREE.Group();

    // Main sphere
    const geometry = new THREE.SphereGeometry(size, 24, 24);
    const material = new THREE.MeshPhongMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.9,
    });
    const sphere = new THREE.Mesh(geometry, material);
    group.add(sphere);

    // Glow sphere
    const glowGeometry = new THREE.SphereGeometry(size * 1.4, 16, 16);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.15,
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    group.add(glow);

    // Label
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    canvas.width = 512;
    canvas.height = 64;
    ctx.fillStyle = 'transparent';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.8)';
    ctx.shadowBlur = 6;
    ctx.fillText(node.label, 256, 40);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(60, 8, 1);
    sprite.position.set(0, size + 6, 0);
    group.add(sprite);

    return group;
  }, []);

  const linkDirectionalParticles = useCallback((link: ConceptLink) => {
    return link.sources && link.sources.length > 0 ? 4 : 0;
  }, []);

  return (
    <ForceGraph3D
      ref={fgRef}
      graphData={graphData}
      width={width}
      height={height}
      backgroundColor="#0f172a"
      nodeThreeObject={nodeThreeObject}
      nodeThreeObjectExtend={false}
      onNodeClick={handleNodeClick}
      onLinkClick={handleLinkClick}
      linkColor={(link: ConceptLink) => getLinkColor(link)}
      linkWidth={(link: ConceptLink) => getLinkWidth(link)}
      linkOpacity={0.6}
      linkDirectionalParticles={linkDirectionalParticles}
      linkDirectionalParticleSpeed={0.005}
      linkDirectionalParticleWidth={2}
      linkDirectionalParticleColor={(link: ConceptLink) => getLinkColor(link)}
      d3AlphaDecay={0.02}
      d3VelocityDecay={0.3}
      warmupTicks={50}
      cooldownTicks={100}
    />
  );
}
