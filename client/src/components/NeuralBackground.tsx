import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  pulsePhase: number;
  pulseSpeed: number;
  color: [number, number, number];
}

const COLORS: [number, number, number][] = [
  [59, 130, 246],   // blue-500
  [99, 102, 241],   // indigo-500
  [79, 70, 229],    // indigo-600
  [139, 92, 246],   // violet-500
  [236, 72, 153],   // pink-500
  [37, 99, 235],    // blue-600
];

const NODE_COUNT = 70;
const CONNECTION_DIST = 160;
const MOUSE_REPEL_DIST = 140;
const MOUSE_REPEL_FORCE = 0.8;
const BASE_SPEED = 0.6;   // minimum speed per node
const MAX_SPEED = 1.2;    // cap so they don't fly away

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let nodes: Node[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    const randomVelocity = () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = BASE_SPEED + Math.random() * (MAX_SPEED - BASE_SPEED);
      return { vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed };
    };

    const init = () => {
      nodes = Array.from({ length: NODE_COUNT }, () => {
        const { vx, vy } = randomVelocity();
        return {
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx,
          vy,
          radius: Math.random() * 2.5 + 1.5,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.04 + 0.02,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const node of nodes) {
        node.pulsePhase += node.pulseSpeed;

        // Mouse repulsion
        const dx = node.x - mx;
        const dy = node.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MOUSE_REPEL_DIST && dist > 0) {
          const force = ((MOUSE_REPEL_DIST - dist) / MOUSE_REPEL_DIST) * MOUSE_REPEL_FORCE;
          node.vx += (dx / dist) * force;
          node.vy += (dy / dist) * force;
        }

        // Very light damping — keeps momentum alive
        node.vx *= 0.995;
        node.vy *= 0.995;

        // Enforce minimum speed so nodes never stall
        const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
        if (speed < BASE_SPEED) {
          const scale = BASE_SPEED / (speed || 1);
          node.vx *= scale;
          node.vy *= scale;
        }

        // Cap max speed
        if (speed > MAX_SPEED) {
          const scale = MAX_SPEED / speed;
          node.vx *= scale;
          node.vy *= scale;
        }

        node.x += node.vx;
        node.y += node.vy;

        // Wrap edges
        if (node.x < -10) node.x = canvas.width + 10;
        if (node.x > canvas.width + 10) node.x = -10;
        if (node.y < -10) node.y = canvas.height + 10;
        if (node.y > canvas.height + 10) node.y = -10;
      }

      // Draw connections
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < CONNECTION_DIST) {
            const opacity = (1 - d / CONNECTION_DIST) * 0.25;
            const [r, g, bl] = a.color;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${r},${g},${bl},${opacity})`;
            ctx.lineWidth = (1 - d / CONNECTION_DIST) * 1.2;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const pulse = 0.6 + 0.4 * Math.sin(node.pulsePhase);
        const [r, g, b] = node.color;
        const nodeRadius = node.radius * (0.8 + 0.4 * pulse);

        // Outer glow
        const glow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, nodeRadius * 5);
        glow.addColorStop(0, `rgba(${r},${g},${b},${0.18 * pulse})`);
        glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius * 5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${0.7 + 0.3 * pulse})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", () => { resize(); init(); });
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
      style={{ zIndex: 0 }}
    />
  );
}
