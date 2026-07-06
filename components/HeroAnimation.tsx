"use client";

import { useRef, useEffect, useCallback } from "react";
import { BRAND, HERO_LABELS } from "@/lib/constants";

interface Node {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  radius: number;
  type: "server" | "api" | "cloud" | "module" | "endpoint";
  active: boolean;
  pulsePhase: number;
}

interface Edge {
  from: number;
  to: number;
  active: boolean;
}

interface Packet {
  edgeIndex: number;
  progress: number;
  speed: number;
  color: string;
}

interface FloatingLabel {
  text: string;
  x: number;
  y: number;
  opacity: number;
  life: number;
}

const NOVA = BRAND.colors.novaGlow;
const AURORA = BRAND.colors.auroraCyan;
const BLACK = BRAND.colors.black;
const WHITE = BRAND.colors.white;
const BORDER = "rgba(0,0,0,0.09)";

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export default function HeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const pausedRef = useRef(false);
  const frameRef = useRef(0);

  const initNetwork = useCallback((width: number, height: number) => {
    const nodeCount = Math.floor(randomBetween(18, 26));
    const nodes: Node[] = [];
    const types: Node["type"][] = ["server", "api", "cloud", "module", "endpoint"];

    for (let i = 0; i < nodeCount; i++) {
      const x = randomBetween(width * 0.1, width * 0.9);
      const y = randomBetween(height * 0.1, height * 0.9);
      nodes.push({
        x,
        y,
        baseX: x,
        baseY: y,
        radius: randomBetween(4, 8),
        type: types[Math.floor(Math.random() * types.length)],
        active: false,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const edges: Edge[] = [];
    for (let i = 0; i < nodes.length; i++) {
      const connections = Math.floor(randomBetween(1, 3));
      for (let c = 0; c < connections; c++) {
        const j = Math.floor(Math.random() * nodes.length);
        if (i !== j) {
          const exists = edges.some(
            (e) => (e.from === i && e.to === j) || (e.from === j && e.to === i)
          );
          if (!exists) edges.push({ from: i, to: j, active: Math.random() > 0.7 });
        }
      }
    }

    const packets: Packet[] = edges.slice(0, 8).map((_, i) => ({
      edgeIndex: i % edges.length,
      progress: Math.random(),
      speed: randomBetween(0.003, 0.008),
      color: Math.random() > 0.85 ? AURORA : NOVA,
    }));

    return { nodes, edges, packets, labels: [] as FloatingLabel[], morphTimer: 0 };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationId: number;
    let network = initNetwork(1, 1);
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      network = initNetwork(rect.width, rect.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        pausedRef.current = !entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    container.addEventListener("mousemove", onMouseMove);

    const drawCloud = (x: number, y: number, size: number) => {
      ctx.beginPath();
      ctx.arc(x - size * 0.3, y, size * 0.4, 0, Math.PI * 2);
      ctx.arc(x, y - size * 0.2, size * 0.5, 0, Math.PI * 2);
      ctx.arc(x + size * 0.35, y, size * 0.35, 0, Math.PI * 2);
      ctx.stroke();
    };

    const drawServer = (x: number, y: number, size: number) => {
      const w = size * 1.6;
      const h = size * 2;
      ctx.strokeRect(x - w / 2, y - h / 2, w, h);
      for (let i = 0; i < 3; i++) {
        const ly = y - h / 2 + (h / 4) * (i + 0.5);
        ctx.beginPath();
        ctx.moveTo(x - w / 2 + 3, ly);
        ctx.lineTo(x + w / 2 - 3, ly);
        ctx.stroke();
      }
    };

    const drawNode = (node: Node) => {
      const { x, y, radius, type, active } = node;
      ctx.save();
      ctx.strokeStyle = active ? NOVA : BLACK;
      ctx.lineWidth = active ? 1.5 : 1;
      ctx.fillStyle = active ? `${NOVA}22` : WHITE;

      if (type === "cloud") {
        drawCloud(x, y, radius * 1.5);
      } else if (type === "server") {
        drawServer(x, y, radius);
      } else {
        ctx.beginPath();
        if (type === "api") {
          ctx.rect(x - radius, y - radius, radius * 2, radius * 2);
        } else {
          ctx.arc(x, y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.stroke();
      }

      if (active) {
        ctx.beginPath();
        ctx.arc(x, y, radius + 4 + Math.sin(node.pulsePhase) * 2, 0, Math.PI * 2);
        ctx.strokeStyle = `${NOVA}44`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.restore();
    };

    const animate = () => {
      if (!pausedRef.current) {
        time += 1;
        frameRef.current = time;
        const { width, height } = container.getBoundingClientRect();
        ctx.clearRect(0, 0, width, height);

        // Circuit board grid
        ctx.strokeStyle = BORDER;
        ctx.lineWidth = 0.5;
        const gridSize = 40;
        for (let gx = 0; gx < width; gx += gridSize) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
          ctx.stroke();
        }
        for (let gy = 0; gy < height; gy += gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(width, gy);
          ctx.stroke();
        }

        // Morph network periodically
        network.morphTimer += 1;
        if (network.morphTimer > 300) {
          network.morphTimer = 0;
          if (Math.random() > 0.5) {
            const idx = Math.floor(Math.random() * network.edges.length);
            if (network.edges[idx]) network.edges[idx].active = !network.edges[idx].active;
          } else {
            const ni = Math.floor(Math.random() * network.nodes.length);
            network.nodes[ni].active = !network.nodes[ni].active;
          }
        }

        // Spawn labels occasionally
        if (time % 180 === 0 && network.labels.length < 3) {
          const label = HERO_LABELS[Math.floor(Math.random() * HERO_LABELS.length)];
          const node = network.nodes[Math.floor(Math.random() * network.nodes.length)];
          network.labels.push({
            text: label,
            x: node.x,
            y: node.y - 20,
            opacity: 0,
            life: 120,
          });
        }

        // Mouse influence on nodes
        const mouse = mouseRef.current;
        network.nodes.forEach((node) => {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const force = (120 - dist) / 120;
            node.x += (dx / dist) * force * 0.3;
            node.y += (dy / dist) * force * 0.3;
          } else {
            node.x += (node.baseX - node.x) * 0.02;
            node.y += (node.baseY - node.y) * 0.02;
          }
          node.pulsePhase += 0.05;
        });

        // Draw edges
        network.edges.forEach((edge, i) => {
          const from = network.nodes[edge.from];
          const to = network.nodes[edge.to];
          if (!from || !to) return;

          ctx.beginPath();
          ctx.moveTo(from.x, from.y);

          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;
          const offset = Math.sin(time * 0.02 + i) * 15;
          ctx.quadraticCurveTo(midX + offset, midY - offset, to.x, to.y);

          ctx.strokeStyle = edge.active ? `${NOVA}66` : BORDER;
          ctx.lineWidth = edge.active ? 1.5 : 1;
          ctx.stroke();
        });

        // Draw and update packets
        network.packets.forEach((packet) => {
          const edge = network.edges[packet.edgeIndex];
          if (!edge) return;
          const from = network.nodes[edge.from];
          const to = network.nodes[edge.to];
          if (!from || !to) return;

          packet.progress += packet.speed;
          if (packet.progress >= 1) {
            packet.progress = 0;
            packet.edgeIndex = Math.floor(Math.random() * network.edges.length);
            packet.color = Math.random() > 0.88 ? AURORA : NOVA;
          }

          const px = from.x + (to.x - from.x) * packet.progress;
          const py = from.y + (to.y - from.y) * packet.progress;

          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fillStyle = packet.color;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fillStyle = `${packet.color}33`;
          ctx.fill();
        });

        // Draw nodes
        network.nodes.forEach(drawNode);

        // Draw labels
        network.labels = network.labels.filter((label) => {
          if (label.life <= 0) return false;
          label.life -= 1;
          if (label.life > 90) label.opacity = Math.min(1, label.opacity + 0.05);
          else if (label.life < 30) label.opacity = Math.max(0, label.opacity - 0.05);

          ctx.save();
          ctx.font = "10px monospace";
          ctx.fillStyle = label.life > 60 ? NOVA : BLACK;
          ctx.globalAlpha = label.opacity;
          ctx.textAlign = "center";
          ctx.fillText(label.text, label.x, label.y);
          ctx.restore();
          return true;
        });
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("mousemove", onMouseMove);
      observer.disconnect();
    };
  }, [initNetwork]);

  return (
    <div ref={containerRef} className="relative h-full w-full min-h-[320px] lg:min-h-0">
      <canvas ref={canvasRef} className="h-full w-full" aria-hidden />
    </div>
  );
}
