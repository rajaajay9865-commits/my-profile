import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Brain,
  Code2,
  Cpu,
  Orbit,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

type BodyIconId = 'sih' | 'ai' | 'fullstack' | 'iot' | 'credentials';

interface SolarSkillBody {
  id: string;
  icon: BodyIconId;
  shortLabel: string;
  titleKey: string;
  title: string;
  roleLine: string;
  detail: string;
  target: string;
  orbitRadius: number;
  speed: number;
  initialAngle: number;
  inclination: number;
  accentHex: string;
  bgGradient: string;
  borderHex: string;
  hasRings?: boolean;
}

const SOLAR_SKILLS: SolarSkillBody[] = [
  {
    id: 'leadership',
    icon: 'sih',
    shortLabel: 'Team C · SIH',
    titleKey: 'SIH · Team C',
    title: 'Team C PM & SIH 2026 Lead',
    roleLine: 'Profolio Beta Team · Team NEURAL KNIGHTS',
    detail: 'Project management, weekly sprint reviews, and AI border surveillance architecture.',
    target: 'about',
    orbitRadius: 0.96,
    speed: 0.21,
    initialAngle: 0.42,
    inclination: 0.03,
    accentHex: '#F0CB6E',
    bgGradient: 'radial-gradient(circle at 32% 28%, #4F3E15, #251E0A 72%, #151106)',
    borderHex: '#E5BE5C',
    hasRings: true,
  },
  {
    id: 'ai-nlp',
    icon: 'ai',
    shortLabel: 'AI & NLP',
    titleKey: 'AI & NLP',
    title: 'Applied AI & Document Intelligence',
    roleLine: 'NeuroTag Studio · FinVault-AI',
    detail: 'Automated document parsing, topic tagging pipelines, and interactive knowledge graphs.',
    target: 'portfolio',
    orbitRadius: 0.46,
    speed: 0.36,
    initialAngle: 2.1,
    inclination: -0.04,
    accentHex: '#7DE2A0',
    bgGradient: 'radial-gradient(circle at 32% 28%, #1D4A2E, #112C1B 72%, #0A1B11)',
    borderHex: '#63C987',
  },
  {
    id: 'full-stack',
    icon: 'fullstack',
    shortLabel: 'Full-Stack',
    titleKey: 'Full-Stack',
    title: 'Full-Stack Web Engineering',
    roleLine: 'React · Node.js · Express · PostgreSQL',
    detail: 'RESTful backend architecture, structured SQL schemas, and responsive cloud deployment.',
    target: 'services',
    orbitRadius: 0.64,
    speed: 0.3,
    initialAngle: 3.72,
    inclination: 0.03,
    accentHex: '#B6D98B',
    bgGradient: 'radial-gradient(circle at 32% 28%, #3A5024, #202E14 72%, #131B0C)',
    borderHex: '#92B867',
  },
  {
    id: 'iot-plc',
    icon: 'iot',
    shortLabel: 'IoT & PLC',
    titleKey: 'IoT & PLC',
    title: 'Smart IoT & Industrial Automation',
    roleLine: 'ESP32 · Modicon M221 · HydroSense 360°',
    detail: 'Real-time CO2, energy, and acoustic monitoring with automated relay and alert control.',
    target: 'portfolio',
    orbitRadius: 0.8,
    speed: 0.25,
    initialAngle: 5.18,
    inclination: -0.03,
    accentHex: '#F3B47A',
    bgGradient: 'radial-gradient(circle at 32% 28%, #543118, #2C190B 72%, #180E06)',
    borderHex: '#DE9757',
  },
  {
    id: 'credentials',
    icon: 'credentials',
    shortLabel: 'Credentials',
    titleKey: 'Credentials',
    title: 'Certifications & Workshops',
    roleLine: 'Automation Anywhere · Celonis · VIT AI · SQL',
    detail: 'Industry certifications and hands-on Agentic AI workshops validating core engineering skills.',
    target: 'certifications',
    orbitRadius: 1.12,
    speed: 0.16,
    initialAngle: 1.48,
    inclination: 0.02,
    accentHex: '#DCE8D2',
    bgGradient: 'radial-gradient(circle at 32% 28%, #3B4635, #1E251A 72%, #121710)',
    borderHex: '#B9CAAE',
  },
];

interface StarSpec {
  x: number;
  y: number;
  r: number;
  alpha: number;
  phase: number;
  tint: string;
}

const STARS: StarSpec[] = Array.from({ length: 80 }, (_, idx) => {
  const s1 = Math.sin(idx * 12.9898) * 43758.5453;
  const s2 = Math.sin(idx * 78.233 + 1.7) * 24634.6345;
  const s3 = Math.sin(idx * 39.425 + 4.3) * 19531.1234;
  const fx = s1 - Math.floor(s1);
  const fy = s2 - Math.floor(s2);
  const fr = s3 - Math.floor(s3);
  const tints = ['#FFFFFF', '#F6E5B8', '#D7E8CA', '#E9F0E2'];
  return {
    x: fx,
    y: fy,
    r: 0.55 + fr * 1.15,
    alpha: 0.2 + fr * 0.55,
    phase: fx * Math.PI * 2,
    tint: tints[idx % tints.length],
  };
});

function SkillIconGlyph({
  icon,
  className,
}: {
  icon: BodyIconId;
  className?: string;
}) {
  switch (icon) {
    case 'sih':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'ai':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'fullstack':
      return <Code2 className={className} aria-hidden="true" />;
    case 'iot':
      return <Cpu className={className} aria-hidden="true" />;
    case 'credentials':
      return <Award className={className} aria-hidden="true" />;
  }
}

interface Hero3DExplorerProps {
  onNavigateSection?: (sectionId: string) => void;
}

export function Hero3DExplorer({ onNavigateSection }: Hero3DExplorerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbNodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const centerCoreRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState<string>(SOLAR_SKILLS[0].id);

  const selectedIdRef = useRef(selectedId);
  const cameraRef = useRef({
    tilt: 0.56,
    yaw: 0.18,
    targetTilt: 0.56,
    targetYaw: 0.18,
    simTime: 0,
  });
  const dragRef = useRef<{
    active: boolean;
    lastX: number;
    lastY: number;
  }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  const activeBody =
    SOLAR_SKILLS.find((body) => body.id === selectedId) ?? SOLAR_SKILLS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTimestamp = performance.now();

    const projectPoint = (
      x: number,
      y: number,
      z: number,
      cx: number,
      cy: number,
      scaleX: number,
      scaleY: number,
      cosYaw: number,
      sinYaw: number,
      cosTilt: number,
      sinTilt: number
    ) => {
      const x1 = x * cosYaw - z * sinYaw;
      const z1 = x * sinYaw + z * cosYaw;
      const y2 = y * cosTilt - z1 * sinTilt;
      const z2 = y * sinTilt + z1 * cosTilt;
      const focal = 4.8;
      const persp = focal / (focal - z2 * 0.58);
      return {
        sx: cx + x1 * scaleX * persp,
        sy: cy + y2 * scaleY * persp,
        depth: z2,
        persp,
      };
    };

    const drawOrbitTrack = (
      body: SolarSkillBody,
      isFrontPass: boolean,
      isSelected: boolean,
      cx: number,
      cy: number,
      scaleX: number,
      scaleY: number,
      cosYaw: number,
      sinYaw: number,
      cosTilt: number,
      sinTilt: number
    ) => {
      const steps = 96;
      ctx.save();
      ctx.lineWidth = isSelected ? 1.55 : 0.9;
      ctx.strokeStyle = isSelected
        ? isFrontPass
          ? 'rgba(240, 203, 110, 0.78)'
          : 'rgba(240, 203, 110, 0.28)'
        : isFrontPass
          ? 'rgba(191, 214, 173, 0.26)'
          : 'rgba(191, 214, 173, 0.11)';

      let drawing = false;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 2;
        const ox = Math.cos(theta) * body.orbitRadius;
        const oz = Math.sin(theta) * body.orbitRadius;
        const oy = Math.sin(theta) * body.orbitRadius * body.inclination;
        const p = projectPoint(
          ox,
          oy,
          oz,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );
        const matchesPass = isFrontPass ? p.depth >= 0 : p.depth < 0;

        if (matchesPass) {
          if (!drawing) {
            ctx.moveTo(p.sx, p.sy);
            drawing = true;
          } else {
            ctx.lineTo(p.sx, p.sy);
          }
        } else {
          drawing = false;
        }
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawOrbitalTrail = (
      body: SolarSkillBody,
      angle: number,
      isSelected: boolean,
      cx: number,
      cy: number,
      scaleX: number,
      scaleY: number,
      cosYaw: number,
      sinYaw: number,
      cosTilt: number,
      sinTilt: number
    ) => {
      ctx.save();
      const trailSteps = 16;
      for (let i = 0; i < trailSteps; i++) {
        const t0 = angle - (i / trailSteps) * 0.48;
        const t1 = angle - ((i + 1) / trailSteps) * 0.48;
        const p0 = projectPoint(
          Math.cos(t0) * body.orbitRadius,
          Math.sin(t0) * body.orbitRadius * body.inclination,
          Math.sin(t0) * body.orbitRadius,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );
        const p1 = projectPoint(
          Math.cos(t1) * body.orbitRadius,
          Math.sin(t1) * body.orbitRadius * body.inclination,
          Math.sin(t1) * body.orbitRadius,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );
        const alpha = (1 - i / trailSteps) * (isSelected ? 0.68 : 0.34);
        ctx.strokeStyle = isSelected
          ? `rgba(240, 203, 110, ${alpha})`
          : `rgba(191, 218, 173, ${alpha})`;
        ctx.lineWidth = isSelected ? 2.1 : 1.3;
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
      ctx.restore();
    };

    const renderFrame = (timestamp: number) => {
      const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
      lastTimestamp = timestamp;

      const rect = canvas.getBoundingClientRect();
      const width = Math.max(280, Math.round(rect.width));
      const height = Math.max(280, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cam = cameraRef.current;
      cam.tilt += (cam.targetTilt - cam.tilt) * Math.min(1, dt * 8);
      cam.yaw += (cam.targetYaw - cam.yaw) * Math.min(1, dt * 8);
      if (!reducedMotion) {
        cam.simTime += dt;
      }

      const nowSec = cam.simTime;
      const cx = width / 2;
      const cy = height * 0.48;
      const scaleX = Math.max(85, Math.min(width * 0.33, (width / 2 - 48) / 1.18));
      const scaleY = Math.max(80, Math.min(height * 0.48, (height / 2 - 46) / 1.18));

      // Deep olive-space backdrop gradient
      const bgGrad = ctx.createRadialGradient(cx, cy, 14, cx, cy, Math.max(width, height) * 0.72);
      bgGrad.addColorStop(0, '#1C2917');
      bgGrad.addColorStop(0.46, '#121B0F');
      bgGrad.addColorStop(1, '#090F07');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft solar galactic horizon band
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);
      const nebula = ctx.createRadialGradient(0, 0, 10, 0, 0, width * 0.54);
      nebula.addColorStop(0, 'rgba(229, 190, 92, 0.11)');
      nebula.addColorStop(0.48, 'rgba(91, 122, 62, 0.07)');
      nebula.addColorStop(1, 'rgba(9, 15, 7, 0)');
      ctx.scale(1.38, 0.52);
      ctx.fillStyle = nebula;
      ctx.beginPath();
      ctx.arc(0, 0, width * 0.54, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Deep-space stars
      for (const star of STARS) {
        const twinkle = reducedMotion
          ? star.alpha
          : star.alpha * (0.65 + 0.35 * Math.sin(nowSec * 1.4 + star.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = star.tint;
        ctx.beginPath();
        ctx.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const cosYaw = Math.cos(cam.yaw);
      const sinYaw = Math.sin(cam.yaw);
      const cosTilt = Math.cos(cam.tilt);
      const sinTilt = Math.sin(cam.tilt);

      // Pass 1: Back halves of orbital ellipses
      for (const body of SOLAR_SKILLS) {
        drawOrbitTrack(
          body,
          false,
          body.id === selectedIdRef.current,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );
      }

      // Pass 2: Central Solar Brain Core Corona & Rotating Flare Ring
      const coronaPulse = 1 + Math.sin(nowSec * 1.6) * 0.035;
      const corona = ctx.createRadialGradient(cx, cy, 10, cx, cy, 80 * coronaPulse);
      corona.addColorStop(0, 'rgba(255, 234, 165, 0.44)');
      corona.addColorStop(0.35, 'rgba(218, 173, 74, 0.22)');
      corona.addColorStop(0.7, 'rgba(94, 128, 63, 0.08)');
      corona.addColorStop(1, 'rgba(9, 15, 7, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, 80 * coronaPulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = 'rgba(245, 211, 124, 0.42)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, 36, nowSec * 0.4, nowSec * 0.4 + Math.PI * 1.25);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(182, 217, 139, 0.28)';
      ctx.beginPath();
      ctx.arc(cx, cy, 42, -nowSec * 0.28, -nowSec * 0.28 + Math.PI * 0.9);
      ctx.stroke();
      ctx.restore();

      // Anchor central Brain core HTML medallion cleanly at (cx, cy)
      if (centerCoreRef.current) {
        centerCoreRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }

      // Pass 3: Front halves of orbital ellipses
      for (const body of SOLAR_SKILLS) {
        drawOrbitTrack(
          body,
          true,
          body.id === selectedIdRef.current,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );
      }

      // Pass 4: Luminous trails + direct GPU-accelerated placement of unique Icon Orbs
      SOLAR_SKILLS.forEach((body, idx) => {
        const angle = body.initialAngle + nowSec * body.speed;
        const ox = Math.cos(angle) * body.orbitRadius;
        const oz = Math.sin(angle) * body.orbitRadius;
        const oy = Math.sin(angle) * body.orbitRadius * body.inclination;
        const proj = projectPoint(
          ox,
          oy,
          oz,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );
        const isSelected = body.id === selectedIdRef.current;

        drawOrbitalTrail(
          body,
          angle,
          isSelected,
          cx,
          cy,
          scaleX,
          scaleY,
          cosYaw,
          sinYaw,
          cosTilt,
          sinTilt
        );

        const el = orbNodeRefs.current[idx];
        if (el) {
          const clampedScale = Math.max(0.76, Math.min(1.1, proj.persp * 0.95));
          const depthZ = Math.round((proj.depth + 2) * 10); // Center brain core sits at zIndex 20
          const opacity = isSelected
            ? 1
            : proj.depth < -0.15
              ? 0.72
              : 0.98;
          el.style.transform = `translate3d(${proj.sx.toFixed(1)}px, ${proj.sy.toFixed(
            1
          )}px, 0) translate(-50%, -50%) scale(${clampedScale.toFixed(3)})`;
          el.style.zIndex = String(depthZ);
          el.style.opacity = opacity.toFixed(2);
        }
      });

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = {
      active: true,
      lastX: e.clientX,
      lastY: e.clientY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    cameraRef.current.targetYaw += dx * 0.008;
    cameraRef.current.targetTilt = Math.max(
      0.24,
      Math.min(1.12, cameraRef.current.targetTilt + dy * 0.007)
    );
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const resetOrbitView = () => {
    cameraRef.current.targetTilt = 0.56;
    cameraRef.current.targetYaw = 0.18;
    setSelectedId(SOLAR_SKILLS[0].id);
  };

  const navigateToTarget = (target: string) => {
    if (onNavigateSection) {
      onNavigateSection(target);
      return;
    }
    const el = document.querySelector(`#${target}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden bg-[#10180D] border border-[#3D4E29]/65 shadow-[0_28px_64px_-28px_rgba(24,35,16,0.62)] flex flex-col justify-between h-full">
      {/* Top Observatory Header */}
      <div className="px-5 py-3.5 border-b border-[#25331D] bg-[#131D10] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Orbit className="w-4 h-4 text-[#DFB858]" aria-hidden="true" />
          <div>
            <span className="font-display text-sm font-semibold text-white block leading-none">
              Neural Solar Skill System
            </span>
            <span className="text-[11px] text-[#A2B495]">
              Core AI Brain · Auto-Revolving Skill &amp; Leadership Orbits
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={resetOrbitView}
          aria-label="Reset solar system angle"
          className="inline-flex items-center justify-center p-1.5 rounded-md text-[#B8C8AB] hover:text-white bg-[#1C2A17] hover:bg-[#273920] border border-[#2E4025] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* 3D Solar Orbital Stage with Central Brain Core & Revolving Unique Skill Icons */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative flex-1 min-h-[300px] sm:min-h-[325px] select-none overflow-hidden cursor-grab active:cursor-grabbing"
        aria-label="Interactive Solar Skill System. Central AI Brain core surrounded by revolving skill and leadership icons."
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Central Luminous Brain Core */}
        <div
          ref={centerCoreRef}
          style={{ zIndex: 20 }}
          className="pointer-events-none absolute top-0 left-0 flex flex-col items-center"
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-[#F6D782] shadow-[0_0_28px_rgba(240,203,110,0.58)]"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #FFF7D9 0%, #E7BF5C 48%, #8F6516 100%)',
            }}
          >
            <Brain className="w-7 h-7 text-[#1B1405]" strokeWidth={2.2} aria-hidden="true" />
          </div>
          <span className="mt-1.5 px-2 py-0.5 rounded bg-[#10180D]/88 border border-[#D9AE4E]/50 font-mono text-[9px] font-bold tracking-widest uppercase text-[#F7DC91]">
            AI · ML CORE
          </span>
        </div>

        {/* 5 Unique Revolving Skill & Leadership Icon Planets */}
        {SOLAR_SKILLS.map((body, idx) => {
          const isSelected = body.id === activeBody.id;
          return (
            <button
              key={body.id}
              ref={(el) => {
                orbNodeRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setSelectedId(body.id)}
              onMouseEnter={() => setSelectedId(body.id)}
              aria-label={`Inspect ${body.title}`}
              className="group absolute top-0 left-0 flex flex-col items-center cursor-pointer focus-visible:outline-none"
              style={{ willChange: 'transform, opacity' }}
            >
              <span className="relative flex items-center justify-center">
                {/* Unique Saturn-style dual gold ring for SIH & Team C Leadership icon */}
                {body.hasRings && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute w-14 h-5 rounded-full border border-[#F0CB6E]/75 -rotate-18"
                  />
                )}

                {/* Precision target aura when active */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-full border border-dashed border-[#F0CB6E]/90"
                  />
                )}

                {/* Circular Planetary Icon Medallion */}
                <span
                  className="relative w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-150 group-hover:scale-110"
                  style={{
                    background: body.bgGradient,
                    border: `1.5px solid ${isSelected ? '#F7DD94' : body.borderHex}`,
                    boxShadow: isSelected
                      ? `0 0 22px ${body.accentHex}70`
                      : `0 6px 16px rgba(0,0,0,0.48)`,
                    color: body.accentHex,
                  }}
                >
                  <SkillIconGlyph icon={body.icon} className="w-[18px] h-[18px]" />
                </span>
              </span>

              {/* Clean compact skill title key anchored under its orbiting icon */}
              <span
                className={`mt-1 px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-tight whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#2A3A20] text-[#FFF3CE] border border-[#E5BE5C]/80'
                    : 'bg-[#0C130A]/85 text-[#D8E5CE] border border-[#2C3D23]/80'
                }`}
              >
                {body.titleKey}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact Docked Icon Selector Bar */}
      <div className="px-4 py-2.5 bg-[#121B0F] border-t border-[#23301B] flex items-center gap-1.5 overflow-x-auto">
        {SOLAR_SKILLS.map((body) => {
          const isSelected = body.id === activeBody.id;
          return (
            <button
              key={body.id}
              type="button"
              onClick={() => setSelectedId(body.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                isSelected
                  ? 'bg-[#2A3A20] text-white border-[#C79B3B]/80'
                  : 'bg-transparent text-[#9FB093] border-transparent hover:text-white hover:bg-[#1B2716]'
              }`}
            >
              <span style={{ color: body.accentHex }} className="inline-flex">
                <SkillIconGlyph icon={body.icon} className="w-3.5 h-3.5" />
              </span>
              {body.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Dedicated Selected Skill & Role Display Panel */}
      <div className="px-5 py-4 bg-[#162213] border-t border-[#26351E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
            style={{
              background: activeBody.bgGradient,
              borderColor: activeBody.borderHex,
              color: activeBody.accentHex,
            }}
          >
            <SkillIconGlyph icon={activeBody.icon} className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#DFB858] mb-0.5 truncate">
              {activeBody.roleLine}
            </p>
            <p className="font-display text-sm font-bold text-white truncate">
              {activeBody.title}
            </p>
            <p className="text-xs text-[#B6C5AA] line-clamp-1 mt-0.5">{activeBody.detail}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigateToTarget(activeBody.target)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#152010] bg-[#E5C168] hover:bg-[#F0CF7E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Explore
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
