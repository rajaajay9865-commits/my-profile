import { BrainCircuit, Code2, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/profileData.ts';
import { GraphicalText } from './GraphicalText.tsx';
import { TiltCard3D } from './TiltCard3D.tsx';

const ICONS: Record<string, typeof Code2> = {
  'full-stack': Code2,
  'ai-nlp': BrainCircuit,
  'iot-automation': Cpu,
};

function ServiceSchematicGraphic({ serviceId }: { serviceId: string }) {
  if (serviceId === 'full-stack') {
    return (
      <div className="relative h-44 rounded-xl overflow-hidden bg-gradient-to-br from-[#141F10] via-[#1D2D17] to-[#10180D] border border-[#344825] mb-6 p-3">
        <svg
          viewBox="0 0 320 150"
          className="w-full h-full block"
          aria-hidden="true"
        >
          {/* Subtle grid lines */}
          <line x1="20" y1="75" x2="300" y2="75" stroke="#364C26" strokeWidth="1" strokeDasharray="4 4" />

          {/* Animated flow connectors */}
          <motion.circle
            cx="96"
            cy="75"
            r="3.2"
            fill="#F0CB6E"
            animate={{ cx: [96, 134] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="188"
            cy="75"
            r="3.2"
            fill="#9BD474"
            animate={{ cx: [188, 224] }}
            transition={{ duration: 1.8, delay: 0.45, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Client UI Layer */}
          <rect x="16" y="42" width="78" height="66" rx="10" fill="#203219" stroke="#7FA45E" strokeWidth="1.2" />
          <rect x="26" y="53" width="32" height="6" rx="3" fill="#E5C168" />
          <rect x="26" y="65" width="56" height="5" rx="2.5" fill="#9BB388" opacity="0.7" />
          <rect x="26" y="75" width="44" height="5" rx="2.5" fill="#9BB388" opacity="0.5" />
          <text x="55" y="98" textAnchor="middle" fill="#E9F2E1" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            UI / SPA
          </text>

          {/* Express REST Core */}
          <rect x="122" y="34" width="76" height="82" rx="12" fill="#263B1D" stroke="#E5C168" strokeWidth="1.4" />
          <circle cx="160" cy="64" r="14" fill="#172412" stroke="#E5C168" strokeWidth="1.2" />
          <text x="160" y="68" textAnchor="middle" fill="#F4D788" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            API
          </text>
          <text x="160" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            REST CORE
          </text>

          {/* SQL & NoSQL Database Cylinder */}
          <rect x="226" y="42" width="78" height="66" rx="10" fill="#203219" stroke="#7FA45E" strokeWidth="1.2" />
          <ellipse cx="265" cy="58" rx="20" ry="6" fill="#314A26" stroke="#A7C986" strokeWidth="1.1" />
          <path d="M245 58 v18 c0 3.5 9 6 20 6 s20 -2.5 20 -6 v-18" fill="none" stroke="#A7C986" strokeWidth="1.1" />
          <text x="265" y="98" textAnchor="middle" fill="#E9F2E1" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            SQL / DB
          </text>
        </svg>
      </div>
    );
  }

  if (serviceId === 'ai-nlp') {
    return (
      <div className="relative h-44 rounded-xl overflow-hidden bg-gradient-to-br from-[#131F12] via-[#1B2C18] to-[#0E170D] border border-[#344825] mb-6 p-3">
        <svg
          viewBox="0 0 320 150"
          className="w-full h-full block"
          aria-hidden="true"
        >
          {/* Knowledge graph connections */}
          <g stroke="#6C9250" strokeWidth="1.1" strokeOpacity="0.65">
            <line x1="66" y1="75" x2="156" y2="75" />
            <line x1="156" y1="75" x2="238" y2="38" />
            <line x1="156" y1="75" x2="254" y2="75" />
            <line x1="156" y1="75" x2="238" y2="112" />
            <line x1="238" y1="38" x2="254" y2="75" />
            <line x1="254" y1="75" x2="238" y2="112" />
          </g>

          {/* Document Input Node */}
          <rect x="20" y="45" width="52" height="60" rx="8" fill="#1F3219" stroke="#8EB867" strokeWidth="1.2" />
          <line x1="30" y1="60" x2="62" y2="60" stroke="#E5C168" strokeWidth="2" strokeLinecap="round" />
          <line x1="30" y1="70" x2="56" y2="70" stroke="#A9C096" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="30" y1="80" x2="60" y2="80" stroke="#A9C096" strokeWidth="1.8" strokeLinecap="round" />
          <text x="46" y="97" textAnchor="middle" fill="#DCE8D2" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            DOCS
          </text>

          {/* Central Neural Engine Ring */}
          <motion.circle
            cx="156"
            cy="75"
            r="32"
            fill="none"
            stroke="#E5C168"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '156px 75px' }}
          />
          <circle cx="156" cy="75" r="22" fill="#273D1E" stroke="#F0CB6E" strokeWidth="1.5" />
          <text x="156" y="73" textAnchor="middle" fill="#FFF4D1" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            NLP
          </text>
          <text x="156" y="85" textAnchor="middle" fill="#DFB858" fontSize="8" fontFamily="JetBrains Mono, monospace">
            AGENT
          </text>

          {/* Knowledge Graph Output Nodes */}
          <circle cx="238" cy="38" r="13" fill="#21381D" stroke="#7DE2A0" strokeWidth="1.3" />
          <text x="238" y="41" textAnchor="middle" fill="#D4F5DF" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            TAG
          </text>

          <circle cx="268" cy="75" r="15" fill="#283F1F" stroke="#F0CB6E" strokeWidth="1.3" />
          <text x="268" y="78" textAnchor="middle" fill="#FFF3CE" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            GRAPH
          </text>

          <circle cx="238" cy="112" r="13" fill="#21381D" stroke="#9BD474" strokeWidth="1.3" />
          <text x="238" y="115" textAnchor="middle" fill="#E3F2D6" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            JSON
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-44 rounded-xl overflow-hidden bg-gradient-to-br from-[#141E11] via-[#1E2C17] to-[#10170C] border border-[#344825] mb-6 p-3">
      <svg
        viewBox="0 0 320 150"
        className="w-full h-full block"
        aria-hidden="true"
      >
        {/* Orbital sensor signal arcs */}
        <motion.circle
          cx="160"
          cy="75"
          r="52"
          fill="none"
          stroke="#DE9757"
          strokeOpacity="0.4"
          strokeWidth="1.1"
          strokeDasharray="5 7"
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '160px 75px' }}
        />

        {/* Sensor bus lines */}
        <g stroke="#7FA35C" strokeWidth="1.2" strokeOpacity="0.65">
          <line x1="68" y1="44" x2="128" y2="66" />
          <line x1="68" y1="106" x2="128" y2="84" />
          <line x1="192" y1="66" x2="252" y2="44" />
          <line x1="192" y1="84" x2="252" y2="106" />
        </g>

        {/* Left Sensors */}
        <rect x="20" y="28" width="54" height="30" rx="7" fill="#22331A" stroke="#F0CB6E" strokeWidth="1.1" />
        <text x="47" y="46" textAnchor="middle" fill="#FFF3CE" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          CO2
        </text>

        <rect x="20" y="92" width="54" height="30" rx="7" fill="#22331A" stroke="#DE9757" strokeWidth="1.1" />
        <text x="47" y="110" textAnchor="middle" fill="#FBD8B6" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          PZEM
        </text>

        {/* Central ESP32 / PLC Controller Chip */}
        <rect x="124" y="45" width="72" height="60" rx="10" fill="#293E1E" stroke="#F0CB6E" strokeWidth="1.5" />
        <text x="160" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ESP32
        </text>
        <text x="160" y="86" textAnchor="middle" fill="#DFB858" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          M221 PLC
        </text>

        {/* Right Actuators / Alerts */}
        <rect x="246" y="28" width="56" height="30" rx="7" fill="#22331A" stroke="#7DE2A0" strokeWidth="1.1" />
        <text x="274" y="46" textAnchor="middle" fill="#D5F5E0" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          RELAY
        </text>

        <rect x="246" y="92" width="56" height="30" rx="7" fill="#22331A" stroke="#9BD474" strokeWidth="1.1" />
        <text x="274" y="110" textAnchor="middle" fill="#E3F2D6" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono, monospace">
          RPA
        </text>
      </svg>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-[#F3F6EF] min-h-[calc(100vh-5rem)]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="text-sm font-semibold text-[#4E6435] mb-2"
          >
            Services
          </motion.p>

          <GraphicalText
            as="h2"
            text="What I build and deliver."
            highlightText="build deliver."
            className="font-display text-3xl sm:text-4xl font-bold text-[#1A2215] tracking-tight mb-3"
            delay={0.08}
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="text-[#4B5743] text-[15px] sm:text-base leading-relaxed"
          >
            End-to-end engineering from relational backends and NLP interfaces to connected embedded prototypes.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.id] ?? Code2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + index * 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <TiltCard3D className="h-full">
                  <article className="group relative h-full rounded-2xl bg-white border border-[#DCE3D4] p-6 sm:p-7 transition-all duration-200 ease-out hover:-translate-y-2 hover:border-[#3D4E29] hover:shadow-[0_22px_44px_-22px_rgba(42,55,28,0.3)] flex flex-col justify-between">
                    <div>
                      {/* Dedicated Animated Schematic Graphic */}
                      <ServiceSchematicGraphic serviceId={service.id} />

                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#EEF2E7] border border-[#DCE3D4] group-hover:border-[#3D4E29] group-hover:bg-[#3D4E29] flex items-center justify-center transition-colors duration-200">
                          <Icon
                            className="w-5 h-5 text-[#3D4E29] group-hover:text-white transition-colors duration-200"
                            aria-hidden="true"
                          />
                        </div>
                        <span className="font-mono text-xs text-[#8B6D23] font-semibold tabular-nums">
                          {service.index}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#1A2215] mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#4F5B46] leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    <p className="text-xs text-[#64715A] group-hover:text-[#2A371C] leading-relaxed pt-4 border-t border-[#E8EDE2] transition-colors">
                      {service.stack}
                    </p>
                  </article>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
