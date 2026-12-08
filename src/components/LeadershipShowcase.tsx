import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Code2,
  Compass,
  Mic,
  Shield,
  Users,
} from 'lucide-react';
import { GraphicalText } from './GraphicalText.tsx';
import { TiltCard3D } from './TiltCard3D.tsx';

interface MissionOrbitNode {
  label: string;
  sublabel: string;
  angleDeg: number;
  ring: 'inner' | 'outer';
}

interface LeadershipMission {
  id: string;
  code: string;
  role: string;
  teamTag: string;
  organization: string;
  period: string;
  summary: string;
  coreHubTitle: string;
  coreHubSub: string;
  deliverables: string[];
  workflowSteps: { phase: string; detail: string }[];
  orbitNodes: MissionOrbitNode[];
  icon: 'users' | 'shield' | 'mic' | 'code';
}

const LEADERSHIP_MISSIONS: LeadershipMission[] = [
  {
    id: 'team-c-pm',
    code: 'MISSION 01',
    role: 'Project Manager — Team C / Beta Team',
    teamTag: 'Profolio Internship',
    organization: 'Profolio Internship Program',
    period: 'Jul 2026 – Aug 2026',
    summary:
      'Directed cross-functional developers and technical consultants through structured weekly reporting cycles, milestone planning, and client-ready deliverable verification.',
    coreHubTitle: 'Team C PM',
    coreHubSub: 'Beta Team Lead',
    deliverables: [
      'Coordinated frontend, backend, and technical consulting workstreams',
      'Ran weekly progress reporting cycles and risk-tracking reviews',
      'Aligned sprint deliverables with project architecture milestones',
    ],
    workflowSteps: [
      { phase: 'Scope & Sprint Plan', detail: 'Milestone breakdown & ownership assignment' },
      { phase: 'Team Execution', detail: 'Developer & consultant synchronization' },
      { phase: 'Weekly Review', detail: 'Deliverable QA & executive reporting' },
    ],
    orbitNodes: [
      { label: 'Developers', sublabel: 'Feature Builds', angleDeg: -32, ring: 'inner' },
      { label: 'Tech Consultants', sublabel: 'Architecture QA', angleDeg: 148, ring: 'inner' },
      { label: 'Weekly Reports', sublabel: 'Executive Sync', angleDeg: 42, ring: 'outer' },
      { label: 'Milestones', sublabel: 'On-Time Delivery', angleDeg: 222, ring: 'outer' },
    ],
    icon: 'users',
  },
  {
    id: 'sih-2026-lead',
    code: 'MISSION 02',
    role: 'Team Leader — Team NEURAL KNIGHTS',
    teamTag: 'Smart India Hackathon 2026',
    organization: 'Smart India Hackathon (SIH 2026)',
    period: '2026',
    summary:
      'Led end-to-end system architecture and cross-discipline engineering for an AI-based border surveillance solution, integrating real-time vision intelligence with alert workflows.',
    coreHubTitle: 'SIH 2026 Lead',
    coreHubSub: 'NEURAL KNIGHTS',
    deliverables: [
      'Architected AI-driven border surveillance detection pipeline',
      'Coordinated AI modeling, hardware sensing, and dashboard teams',
      'Owned technical pitch presentation and prototype integration',
    ],
    workflowSteps: [
      { phase: 'Edge & Vision Feed', detail: 'Multi-sensor & camera surveillance ingest' },
      { phase: 'Neural Analysis', detail: 'Automated anomaly & perimeter classification' },
      { phase: 'Command Alerting', detail: 'Real-time tactical dashboard & escalation' },
    ],
    orbitNodes: [
      { label: 'AI Vision Core', sublabel: 'Threat Detection', angleDeg: -22, ring: 'inner' },
      { label: 'Edge Telemetry', sublabel: 'Sensor Fusion', angleDeg: 158, ring: 'inner' },
      { label: 'System Blueprint', sublabel: 'Architecture Lead', angleDeg: 60, ring: 'outer' },
      { label: 'Alert Console', sublabel: 'Live Response', angleDeg: 240, ring: 'outer' },
    ],
    icon: 'shield',
  },
  {
    id: 'gdg-campus',
    code: 'MISSION 03',
    role: 'Public Speaking & Workshop Delivery Team',
    teamTag: 'GDG on Campus',
    organization: 'Google Developer Groups on Campus · DCE Chennai',
    period: 'Campus Community',
    summary:
      'Facilitated technical sessions, hands-on coding workshops, and peer-led developer talks at Dhanalakshmi College of Engineering to grow practical engineering literacy.',
    coreHubTitle: 'GDG Speaker',
    coreHubSub: 'DCE Campus',
    deliverables: [
      'Delivered live technical presentations and practical code labs',
      'Mentored student peers on full-stack and AI development tools',
      'Organized interactive developer community sessions on campus',
    ],
    workflowSteps: [
      { phase: 'Topic Design', detail: 'Curating hands-on engineering curricula' },
      { phase: 'Live Workshop', detail: 'Interactive stage & lab facilitation' },
      { phase: 'Peer Enablement', detail: 'Take-home templates & Q&A mentoring' },
    ],
    orbitNodes: [
      { label: 'Tech Talks', sublabel: 'Public Speaking', angleDeg: -38, ring: 'inner' },
      { label: 'Hands-On Labs', sublabel: 'Live Coding', angleDeg: 142, ring: 'inner' },
      { label: 'AI & Web Stack', sublabel: 'Modern Tooling', angleDeg: 45, ring: 'outer' },
      { label: 'Student Devs', sublabel: 'Campus Growth', angleDeg: 225, ring: 'outer' },
    ],
    icon: 'mic',
  },
  {
    id: 'cognifyz-intern',
    code: 'MISSION 04',
    role: 'Virtual Development Intern',
    teamTag: 'Cognifyz IT Solutions',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    period: 'Software Engineering',
    summary:
      'Executed structured software engineering project deliverables under strict quality review benchmarks, earning verified completion credentials.',
    coreHubTitle: 'Dev Intern',
    coreHubSub: 'Cognifyz IT',
    deliverables: [
      'Implemented assigned full-stack and programming task modules',
      'Followed clean code structure and documentation guidelines',
      'Cleared technical quality reviews for certification award',
    ],
    workflowSteps: [
      { phase: 'Task Spec', detail: 'Requirement analysis & design plan' },
      { phase: 'Implementation', detail: 'Clean modular engineering delivery' },
      { phase: 'Quality Audit', detail: 'Review sign-off & certification' },
    ],
    orbitNodes: [
      { label: 'Requirements', sublabel: 'Spec Breakdown', angleDeg: -26, ring: 'inner' },
      { label: 'Core Code', sublabel: 'Clean Modules', angleDeg: 154, ring: 'inner' },
      { label: 'Code Review', sublabel: 'QA Verification', angleDeg: 55, ring: 'outer' },
      { label: 'Certification', sublabel: 'Verified Output', angleDeg: 235, ring: 'outer' },
    ],
    icon: 'code',
  },
];

function renderMissionIcon(icon: LeadershipMission['icon']) {
  switch (icon) {
    case 'users':
      return <Users className="w-4 h-4" aria-hidden="true" />;
    case 'shield':
      return <Shield className="w-4 h-4" aria-hidden="true" />;
    case 'mic':
      return <Mic className="w-4 h-4" aria-hidden="true" />;
    case 'code':
      return <Code2 className="w-4 h-4" aria-hidden="true" />;
  }
}

export function LeadershipShowcase() {
  const [selectedId, setSelectedId] = useState<string>(LEADERSHIP_MISSIONS[0].id);
  const active =
    LEADERSHIP_MISSIONS.find((m) => m.id === selectedId) ?? LEADERSHIP_MISSIONS[0];

  return (
    <section
      id="leadership"
      className="py-16 sm:py-20 border-t border-[#E4EAE0] bg-[#F7FAF4]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#4E6435] mb-2">
              Leadership &amp; Team Command
            </p>
            <GraphicalText
              as="h2"
              text="Team C Project Management & SIH 2026 Mission Control."
              highlightText="Team C SIH 2026"
              className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight"
              delay={0.08}
            />
          </div>
          <p className="text-sm text-[#4F5B46] max-w-sm">
            Select any leadership role below to inspect its execution workflow and verified
            outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Leadership Mission Selector Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {LEADERSHIP_MISSIONS.map((mission, idx) => {
              const isSelected = mission.id === active.id;
              return (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, x: -16, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <TiltCard3D>
                  <button
                    type="button"
                    onClick={() => setSelectedId(mission.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#172213] text-white border-[#C79B3B]/80 shadow-[0_18px_40px_-24px_rgba(23,34,19,0.75)]'
                        : 'bg-white text-[#1A2215] border-[#DCE4D3] hover:border-[#3D4E29]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold tracking-wider uppercase ${
                          isSelected ? 'text-[#E5C168]' : 'text-[#4E6435]'
                        }`}
                      >
                        {renderMissionIcon(mission.icon)}
                        {mission.code} · {mission.teamTag}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-[#B5C6A8]' : 'text-[#8B6D23]'
                        }`}
                      >
                        {mission.period}
                      </span>
                    </div>

                    <h3
                      className={`font-display text-base font-bold leading-snug mb-1.5 ${
                        isSelected ? 'text-white' : 'text-[#1A2215]'
                      }`}
                    >
                      {mission.role}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed line-clamp-2 ${
                        isSelected ? 'text-[#C6D4BA]' : 'text-[#54614B]'
                      }`}
                    >
                      {mission.summary}
                    </p>
                  </button>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Clean Executive Leadership Brief & Execution Workflow */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#10180D] via-[#172313] to-[#0D140A] border border-[#3D4E29]/65 shadow-[0_26px_60px_-26px_rgba(20,30,15,0.65)] flex flex-col justify-between">
              {/* Top Role Header */}
              <div className="px-6 py-4 border-b border-[#26361E] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#E5C168]" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#E5C168]">
                    {active.teamTag}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-[#B8C8AB] tabular-nums">
                  {active.period}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-7"
                >
                  {/* Clean Role Title & Summary */}
                  <div>
                    <p className="text-xs font-semibold text-[#9BB08A] mb-1.5">
                      {active.organization}
                    </p>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold text-white leading-snug mb-3">
                      {active.role}
                    </h3>
                    <p className="text-sm text-[#CDD9C3] leading-relaxed">{active.summary}</p>
                  </div>

                  {/* Execution Pipeline Strip */}
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#DFB858] mb-3">
                      Execution Workflow
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {active.workflowSteps.map((step, idx) => (
                        <div
                          key={step.phase}
                          className="p-4 rounded-xl bg-[#162312] border border-[#293B20]"
                        >
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#DFB858] mb-1.5">
                            Stage 0{idx + 1}
                          </p>
                          <p className="text-xs sm:text-[13px] font-bold text-white mb-1">
                            {step.phase}
                          </p>
                          <p className="text-xs text-[#B3C4A5] leading-relaxed">{step.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Outcomes List */}
                  <div className="pt-5 border-t border-[#24341C] space-y-2.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9BB08A] mb-2">
                      Key Outcomes
                    </p>
                    {active.deliverables.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#DFB858] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm text-[#DCE6D3] leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
