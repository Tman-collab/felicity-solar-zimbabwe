import React, { useState } from 'react';
import { ProjectItem } from '../types/solar';

interface ProjectVisualProps {
  project: ProjectItem;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const [showSchematic, setShowSchematic] = useState(!project.imageUrl);

  const hasPhoto = Boolean(project.imageUrl) && !imgError;

  return (
    <div className="w-full rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/30 flex flex-col">
      {/* Dedicated Top Bar for Visual Header & Mode Switcher (Never overlaps content) */}
      <div className="px-3.5 py-2 bg-[#07150d] text-white border-b border-white/10 flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2 text-[#8bbd92] truncate">
          <span className="font-medium truncate">
            {!showSchematic && hasPhoto ? 'Site Photo' : 'Single-Line Schematic'}
          </span>
          <span className="text-white/30">·</span>
          <span className="text-white font-semibold shrink-0">{project.suburb}</span>
        </div>

        {hasPhoto ? (
          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-white/10 shrink-0">
            <button
              type="button"
              onClick={() => setShowSchematic(false)}
              className={`px-2 py-0.5 rounded font-semibold transition-colors ${
                !showSchematic ? 'bg-solar-amber text-black' : 'text-white/80 hover:text-white'
              }`}
            >
              Site Photo
            </button>
            <button
              type="button"
              onClick={() => setShowSchematic(true)}
              className={`px-2 py-0.5 rounded font-semibold transition-colors ${
                showSchematic ? 'bg-solar-amber text-black' : 'text-white/80 hover:text-white'
              }`}
            >
              1-Line Diagram
            </button>
          </div>
        ) : (
          <span className="font-mono text-[10px] text-solar-amber shrink-0">
            {project.capacity}
          </span>
        )}
      </div>

      {!showSchematic && hasPhoto ? (
        <div className="relative w-full h-52 sm:h-60">
          <img
            src={project.imageUrl}
            alt={project.title}
            loading="lazy"
            decoding="async"
            onError={() => {
              setImgError(true);
              setShowSchematic(true);
            }}
            className={`w-full h-full object-cover ${project.imagePosition || 'object-center'} block`}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3 flex items-center justify-between gap-2 text-xs text-white">
            <span className="font-semibold truncate">{project.beforeAfterMetric}</span>
            <span className="font-mono text-primary-fixed font-bold tabular-nums shrink-0">{project.dailyYieldKwh}</span>
          </div>
        </div>
      ) : (
        /* Bespoke Single-Line Engineering Architecture Diagram per Harare Project */
        <div className="w-full h-52 sm:h-60 bg-[#0b1f13] text-white px-3.5 py-3 flex flex-col justify-between relative overflow-hidden">

          {project.schematicType === 'three-phase-10kva' && (
            <svg viewBox="0 0 380 130" className="w-full h-36 my-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* PV String Array */}
              <rect x="8" y="16" width="84" height="42" rx="6" fill="#1e4d2b" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="16" y="34" fill="#ffffff" fontSize="8.5" fontWeight="700">16× 550W PV</text>
              <text x="16" y="48" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">8.8kWp Dual String</text>

              {/* LiFePO4 Rack */}
              <rect x="8" y="72" width="84" height="42" rx="6" fill="#1e4d2b" stroke="#25D366" strokeWidth="1.5" />
              <text x="16" y="90" fill="#ffffff" fontSize="8.5" fontWeight="700">3× 5.12kWh</text>
              <text x="16" y="104" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">15.36kWh LiFePO4</text>

              {/* Lines to 3-Phase Hybrid Core */}
              <path d="M92 37 H138 M92 93 H138" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3 2" />

              {/* Central 10kVA 3-Phase Hybrid Inverter */}
              <rect x="138" y="28" width="104" height="74" rx="8" fill="#023616" stroke="#8bbd92" strokeWidth="2" />
              <text x="150" y="50" fill="#F59E0B" fontSize="9" fontWeight="800">FELICITY 10kVA</text>
              <text x="150" y="64" fill="#ffffff" fontSize="8" fontWeight="600">3-PHASE HYBRID</text>
              <text x="150" y="78" fill="#8bbd92" fontSize="7.5" fontFamily="monospace">L1 / L2 / L3 · 380V</text>
              <text x="150" y="91" fill="#25D366" fontSize="7" fontFamily="monospace">&lt;10ms Transfer</text>

              {/* 3-Phase Output Lines */}
              <line x1="242" y1="48" x2="282" y2="48" stroke="#ef4444" strokeWidth="2" />
              <line x1="242" y1="65" x2="282" y2="65" stroke="#eab308" strokeWidth="2" />
              <line x1="242" y1="82" x2="282" y2="82" stroke="#3b82f6" strokeWidth="2" />

              {/* Load Distribution Panel */}
              <rect x="282" y="24" width="90" height="82" rx="6" fill="#141b2b" stroke="#c1c9be" strokeWidth="1.5" />
              <text x="292" y="43" fill="#ffffff" fontSize="8" fontWeight="700">ESTATE &amp; CLINIC</text>
              <text x="292" y="58" fill="#bbefc1" fontSize="7.5">• 2× Borehole Pumps</text>
              <text x="292" y="71" fill="#bbefc1" fontSize="7.5">• Cold Chain Fridges</text>
              <text x="292" y="84" fill="#bbefc1" fontSize="7.5">• Inverter HVAC</text>
              <text x="292" y="97" fill="#F59E0B" fontSize="7" fontFamily="monospace">38.2 kWh/day</text>
            </svg>
          )}

          {project.schematicType === 'retrofit-5kva' && (
            <svg viewBox="0 0 380 130" className="w-full h-36 my-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="18" width="86" height="40" rx="6" fill="#1e4d2b" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="18" y="36" fill="#ffffff" fontSize="8.5" fontWeight="700">6× 550W ROOF</text>
              <text x="18" y="49" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">3.3kWp Array</text>

              <rect x="10" y="70" width="86" height="42" rx="6" fill="#1e4d2b" stroke="#25D366" strokeWidth="1.5" />
              <text x="18" y="88" fill="#ffffff" fontSize="8.5" fontWeight="700">LPBA48100 WALL</text>
              <text x="18" y="102" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">5.12kWh 6000 Cyc</text>

              <path d="M96 38 H142 M96 91 H142" stroke="#25D366" strokeWidth="2" />

              <rect x="142" y="30" width="98" height="70" rx="8" fill="#023616" stroke="#F59E0B" strokeWidth="2" />
              <text x="154" y="52" fill="#F59E0B" fontSize="9" fontWeight="800">IVEM 5048</text>
              <text x="154" y="66" fill="#ffffff" fontSize="8" fontWeight="600">5kVA 48V SMART</text>
              <text x="154" y="80" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">CAN/RS485 BMS</text>
              <text x="154" y="92" fill="#25D366" fontSize="7" fontFamily="monospace">Wi-Fi Telemetry</text>

              <path d="M240 65 H280" stroke="#ffffff" strokeWidth="2" />

              <rect x="280" y="24" width="90" height="82" rx="6" fill="#141b2b" stroke="#8bbd92" strokeWidth="1.5" />
              <text x="290" y="43" fill="#ffffff" fontSize="8" fontWeight="700">HIGHLANDS DB</text>
              <text x="290" y="58" fill="#bbefc1" fontSize="7.5">• 1HP Borehole</text>
              <text x="290" y="71" fill="#bbefc1" fontSize="7.5">• Deep Freezer</text>
              <text x="290" y="84" fill="#bbefc1" fontSize="7.5">• CCTV &amp; Fibre</text>
              <text x="290" y="97" fill="#F59E0B" fontSize="7" fontFamily="monospace">19Hr Autonomy</text>
            </svg>
          )}

          {project.schematicType === 'borehole-2kw' && (
            <svg viewBox="0 0 380 130" className="w-full h-36 my-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="34" width="88" height="62" rx="6" fill="#1e4d2b" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="18" y="56" fill="#ffffff" fontSize="8.5" fontWeight="700">6× 550W PV</text>
              <text x="18" y="70" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">270V DC Series</text>
              <text x="18" y="84" fill="#F59E0B" fontSize="7.5">Ground Rack</text>

              <path d="M98 65 H142" stroke="#F59E0B" strokeWidth="2.5" />

              <rect x="142" y="30" width="96" height="70" rx="8" fill="#023616" stroke="#25D366" strokeWidth="2" />
              <text x="152" y="52" fill="#25D366" fontSize="9" fontWeight="800">2.2kW MPPT VFD</text>
              <text x="152" y="66" fill="#ffffff" fontSize="8" fontWeight="600">SOLAR PUMP DRIVE</text>
              <text x="152" y="80" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">Soft-Start 3HP</text>
              <text x="152" y="92" fill="#F59E0B" fontSize="7" fontFamily="monospace">Dry-Run Probe</text>

              <path d="M238 65 H280" stroke="#38bdf8" strokeWidth="2.5" />

              <rect x="280" y="24" width="90" height="82" rx="6" fill="#141b2b" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="290" y="43" fill="#ffffff" fontSize="8" fontWeight="700">85m BOREHOLE</text>
              <text x="290" y="58" fill="#bae6fd" fontSize="7.5">• 10,000L Tank</text>
              <text x="290" y="71" fill="#bae6fd" fontSize="7.5">• Float Auto-Stop</text>
              <text x="290" y="84" fill="#bae6fd" fontSize="7.5">• Drip Irrigation</text>
              <text x="290" y="97" fill="#25D366" fontSize="7" fontFamily="monospace">14,000 L / Day</text>
            </svg>
          )}

          {project.schematicType === 'hybrid-8kw' && (
            <svg viewBox="0 0 380 130" className="w-full h-36 my-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="18" width="86" height="40" rx="6" fill="#1e4d2b" stroke="#F59E0B" strokeWidth="1.5" />
              <text x="18" y="36" fill="#ffffff" fontSize="8.5" fontWeight="700">14× 550W PV</text>
              <text x="18" y="49" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">7.7kWp Dual MPPT</text>

              <rect x="10" y="70" width="86" height="42" rx="6" fill="#1e4d2b" stroke="#25D366" strokeWidth="1.5" />
              <text x="18" y="88" fill="#ffffff" fontSize="8.5" fontWeight="700">3× 5.12kWh</text>
              <text x="18" y="102" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">15.36kWh LiFePO4</text>

              <path d="M96 38 H142 M96 91 H142" stroke="#F59E0B" strokeWidth="2" />

              <rect x="142" y="30" width="98" height="70" rx="8" fill="#023616" stroke="#8bbd92" strokeWidth="2" />
              <text x="154" y="52" fill="#F59E0B" fontSize="9" fontWeight="800">IVGM 8048</text>
              <text x="154" y="66" fill="#ffffff" fontSize="8" fontWeight="600">8kW HYBRID CORE</text>
              <text x="154" y="80" fill="#bbefc1" fontSize="7.5" fontFamily="monospace">Dual MPPT 500V</text>
              <text x="154" y="92" fill="#25D366" fontSize="7" fontFamily="monospace">&lt;8ms UPS Sync</text>

              <path d="M240 65 H280" stroke="#ffffff" strokeWidth="2" />

              <rect x="280" y="24" width="90" height="82" rx="6" fill="#141b2b" stroke="#8bbd92" strokeWidth="1.5" />
              <text x="290" y="43" fill="#ffffff" fontSize="8" fontWeight="700">EASTLEA HOME</text>
              <text x="290" y="58" fill="#bbefc1" fontSize="7.5">• 1.5HP Borehole</text>
              <text x="290" y="71" fill="#bbefc1" fontSize="7.5">• 2× Freezers</text>
              <text x="290" y="84" fill="#bbefc1" fontSize="7.5">• Full Home Circuit</text>
              <text x="290" y="97" fill="#F59E0B" fontSize="7" fontFamily="monospace">28.4 kWh/day</text>
            </svg>
          )}

          <div className="flex items-center justify-between text-[11px] text-[#bbefc1] border-t border-white/10 pt-2">
            <span>{project.beforeAfterMetric}</span>
            <span className="font-mono text-solar-amber">{project.transferLatency}</span>
          </div>
        </div>
      )}
    </div>
  );
};
