import React, { useState, useEffect } from 'react';
import { CALCULATOR_TIERS, SHOWROOM_CONTACT } from '../../data/solarData';

interface ApplianceItem {
  id: string;
  name: string;
  powerWatts: number;
  overnightAvgWatts: number;
  loadWindow: 'overnight' | 'daytime-pv';
  defaultTier: number;
}

const COMMON_APPLIANCES: ApplianceItem[] = [
  { id: 'lighting', name: 'LED Home Lighting (10-15 Bulbs)', powerWatts: 150, overnightAvgWatts: 90, loadWindow: 'overnight', defaultTier: 0 },
  { id: 'wifi', name: 'Wi-Fi Fibre Router & Laptops', powerWatts: 120, overnightAvgWatts: 65, loadWindow: 'overnight', defaultTier: 0 },
  { id: 'tv', name: 'Smart TV, DSTV & Entertainment', powerWatts: 200, overnightAvgWatts: 110, loadWindow: 'overnight', defaultTier: 0 },
  { id: 'fridge', name: 'Double-Door Refrigerator (Compressor Cycle)', powerWatts: 350, overnightAvgWatts: 120, loadWindow: 'overnight', defaultTier: 0 },
  { id: 'freezer', name: 'Chest Deep Freezer (Compressor Cycle)', powerWatts: 450, overnightAvgWatts: 140, loadWindow: 'overnight', defaultTier: 1 },
  { id: 'gate', name: 'Security Alarm, CCTV & Gate Motor', powerWatts: 250, overnightAvgWatts: 60, loadWindow: 'overnight', defaultTier: 1 },
  { id: 'borehole', name: 'Submersible Borehole Pump (1HP-1.5HP)', powerWatts: 1100, overnightAvgWatts: 0, loadWindow: 'daytime-pv', defaultTier: 1 },
  { id: 'microwave', name: 'Microwave & Kitchen Appliances', powerWatts: 1200, overnightAvgWatts: 0, loadWindow: 'daytime-pv', defaultTier: 1 },
  { id: 'ac', name: 'Inverter Air Conditioner (12,000 BTU)', powerWatts: 1500, overnightAvgWatts: 380, loadWindow: 'daytime-pv', defaultTier: 2 },
  { id: 'workshop', name: 'Booster Pumps / Three-Phase Office Gear', powerWatts: 3000, overnightAvgWatts: 250, loadWindow: 'daytime-pv', defaultTier: 2 },
];

interface CalculatorScreenProps {
  selectedTierIndex: number;
  setSelectedTierIndex: (index: number) => void;
}

export const CalculatorScreen: React.FC<CalculatorScreenProps> = ({
  selectedTierIndex,
  setSelectedTierIndex,
}) => {
  const [selectedAppliances, setSelectedAppliances] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('fsz_selected_appliances');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return ['lighting', 'wifi', 'tv', 'fridge', 'freezer', 'borehole', 'gate'];
  });

  const [fuelLitresPerDay, setFuelLitresPerDay] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('fsz_fuel_litres');
      if (saved) return Number(saved);
    } catch {
      // fallback
    }
    return CALCULATOR_TIERS[selectedTierIndex]?.defaultGeneratorLitresPerDay ?? 5;
  });

  useEffect(() => {
    try {
      localStorage.setItem('fsz_selected_appliances', JSON.stringify(selectedAppliances));
    } catch {
      // ignore storage errors
    }
  }, [selectedAppliances]);

  useEffect(() => {
    try {
      localStorage.setItem('fsz_fuel_litres', String(fuelLitresPerDay));
    } catch {
      // ignore storage errors
    }
  }, [fuelLitresPerDay]);

  const currentTier = CALCULATOR_TIERS[selectedTierIndex] || CALCULATOR_TIERS[1];

  const handleTierSwitch = (idx: number) => {
    setSelectedTierIndex(idx);
    setFuelLitresPerDay(CALCULATOR_TIERS[idx].defaultGeneratorLitresPerDay);
  };

  const toggleAppliance = (id: string) => {
    let next: string[];
    if (selectedAppliances.includes(id)) {
      next = selectedAppliances.filter((item) => item !== id);
    } else {
      next = [...selectedAppliances, id];
    }
    setSelectedAppliances(next);

    const totalWatts = next.reduce((sum, itemId) => {
      const app = COMMON_APPLIANCES.find((a) => a.id === itemId);
      return sum + (app ? app.powerWatts : 0);
    }, 0);

    if (totalWatts > 4200 || next.includes('workshop')) {
      setSelectedTierIndex(2);
    } else if (totalWatts > 1400 || next.includes('borehole') || next.includes('freezer')) {
      setSelectedTierIndex(1);
    } else {
      setSelectedTierIndex(0);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = parseInt(e.target.value, 10);
    handleTierSwitch(idx);
  };

  // Engineering Metrics Calculation
  const calculatedTotalWatts = selectedAppliances.reduce((sum, itemId) => {
    const app = COMMON_APPLIANCES.find((a) => a.id === itemId);
    return sum + (app ? app.powerWatts : 0);
  }, 0);

  const daytimePvPeakWatts = selectedAppliances.reduce((sum, itemId) => {
    const app = COMMON_APPLIANCES.find((a) => a.id === itemId);
    return sum + (app && app.loadWindow === 'daytime-pv' ? app.powerWatts : 0);
  }, 0);

  const overnightContinuousWatts = Math.max(
    180,
    selectedAppliances.reduce((sum, itemId) => {
      const app = COMMON_APPLIANCES.find((a) => a.id === itemId);
      return sum + (app ? app.overnightAvgWatts : 0);
    }, 0)
  );

  // Overnight Battery Autonomy (Hours) = (Usable kWh * 1000) / Overnight Avg Watts
  const estimatedOvernightHours = Math.min(
    24,
    Math.round(((currentTier.batteryUsableKwh * 1000) / overnightContinuousWatts) * 10) / 10
  );

  // Inverter Load Utilization Percentage
  const inverterUtilizationPct = Math.min(
    100,
    Math.round((calculatedTotalWatts / currentTier.inverterContinuousWatts) * 100)
  );

  // Generator Fuel Offset & ROI Payback Math
  const costPerLitreEffective =
    SHOWROOM_CONTACT.harareFuelPricePerLitreUsd + SHOWROOM_CONTACT.generatorMaintenancePerLitreUsd;
  const monthlyFuelSavedUsd = Math.round(fuelLitresPerDay * costPerLitreEffective * 30);
  const annualFuelSavedUsd = monthlyFuelSavedUsd * 12;
  const paybackMonths =
    monthlyFuelSavedUsd > 0
      ? Math.max(4, Math.round((currentTier.baseCostUsd / monthlyFuelSavedUsd) * 10) / 10)
      : 0;

  const whatsappMessage = `Hi Felicity Solar Zimbabwe, I used your Sizing & ROI Calculator and would like a quote for the ${currentTier.headline} (${currentTier.powerRating}). Peak load: ~${calculatedTotalWatts}W (${estimatedOvernightHours}h overnight LiFePO4 autonomy), offsetting ${fuelLitresPerDay}L/day generator fuel ($${monthlyFuelSavedUsd}/mo saved).`;

  return (
    <div className="flex flex-col w-full px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16 max-w-7xl mx-auto space-y-8 bg-surface text-on-surface">
      {/* Header Scope */}
      <div className="flex flex-col space-y-2 border-b border-border-subtle pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
          <span>Engineering Load & Generator ROI Simulator</span>
          <span className="text-outline-variant" aria-hidden="true">·</span>
          <span className="text-text-muted">Daytime PV vs. Overnight LiFePO4 Autonomy</span>
        </div>
        <h1 className="font-headline-lg text-on-surface text-balance">
          Solar System Sizing & Fuel Payback Calculator
        </h1>
        <p className="font-body-md text-text-muted max-w-[65ch] text-pretty">
          Simulate your Harare household or commercial circuits, separate daytime solar-driven loads (borehole pumps) from overnight LiFePO4 battery draw, and calculate your generator fuel payback period.
        </p>
      </div>

      {/* Main Grid: Clean 2-column architectural workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cohesive Interactive Panel (Single elevation, hairline divided) */}
        <div className="lg:col-span-7 bg-surface-white rounded-2xl p-6 sm:p-7 shadow-solar-sm border border-border-subtle divide-y divide-outline-variant/20 space-y-6">
          {/* Section 1: Power Scope Selector */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-on-surface">
                01. Select System Power Scope
              </span>
              <span className="text-xs font-mono font-bold text-primary tabular-nums">
                {currentTier.tierName} ({currentTier.powerRating})
              </span>
            </div>

            {/* Segmented Controls */}
            <div className="grid grid-cols-3 gap-2 p-1 bg-surface-container-low rounded-xl border border-outline-variant/30">
              {CALCULATOR_TIERS.map((tier, idx) => {
                const isSelected = selectedTierIndex === idx;
                return (
                  <button
                    key={tier.id}
                    onClick={() => handleTierSwitch(idx)}
                    className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-lg text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap ${
                      isSelected
                        ? 'bg-surface-white text-on-surface shadow-solar-sm font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="text-[11px] font-semibold opacity-75">
                      {tier.tierName}
                    </span>
                    <span className="text-base sm:text-lg font-extrabold font-mono tabular-nums">{tier.powerRating}</span>
                    <span className="text-[11px] truncate max-w-full text-text-muted">
                      {tier.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Slider */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-xs font-semibold text-text-muted">
                <span>Essential Backup</span>
                <span className="text-secondary font-bold">Slide to Adjust Capacity</span>
                <span>Commercial 3-Phase</span>
              </div>
              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={selectedTierIndex}
                onChange={handleSliderChange}
                aria-label="Power tier selection slider"
                className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <div className="flex justify-between text-xs text-on-surface-variant font-mono font-bold tabular-nums">
                <span>3kVA (2.56kWh)</span>
                <span>5kVA (5.12kWh)</span>
                <span>10kVA+ (15.36kWh)</span>
              </div>
            </div>
          </div>

          {/* Section 2: Appliance Load Simulation with Daytime PV vs Overnight Tags */}
          <div className="pt-6 space-y-3.5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-headline-sm text-on-surface">
                02. Connected Appliance Simulation
              </h2>
              <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                <span className="text-secondary font-semibold">
                  Daytime PV: {daytimePvPeakWatts}W
                </span>
                <span className="text-outline-variant">·</span>
                <span className="text-primary font-bold">
                  Overnight Draw: ~{overnightContinuousWatts}W avg
                </span>
              </div>
            </div>
            <p className="font-body-sm text-text-muted">
              Toggle appliances to model daytime solar-direct loads (borehole pumps, heating) versus overnight battery reserve loads:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {COMMON_APPLIANCES.map((app) => {
                const isChecked = selectedAppliances.includes(app.id);
                return (
                  <button
                    key={app.id}
                    onClick={() => toggleAppliance(app.id)}
                    className={`flex items-start justify-between gap-2 p-3 rounded-xl border text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isChecked
                        ? 'border-primary bg-surface-container-low text-on-surface font-medium'
                        : 'border-border-subtle hover:bg-surface-container-low/50 text-text-muted'
                    }`}
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="font-semibold leading-snug">{app.name}</span>
                      <span className="text-[10px] text-text-muted mt-0.5">
                        {app.loadWindow === 'daytime-pv' ? 'Daytime Solar PV Priority' : '24/7 & Overnight Battery'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 pt-0.5">
                      <span className="text-[11px] text-text-muted tabular-nums font-mono">{app.powerWatts}W</span>
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center text-[10px] select-none shrink-0 ${
                          isChecked ? 'bg-primary text-on-primary font-bold' : 'border border-outline-variant'
                        }`}
                        aria-hidden="true"
                      >
                        {isChecked ? '✓' : ''}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Generator Fuel Offset & Payback Estimator */}
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h2 className="font-headline-sm text-on-surface">
                  03. Petrol / Diesel Generator Fuel Offset
                </h2>
                <p className="text-xs text-text-muted">
                  Based on Harare pump price (${SHOWROOM_CONTACT.harareFuelPricePerLitreUsd}/L) + oil & servicing (${SHOWROOM_CONTACT.generatorMaintenancePerLitreUsd}/L)
                </p>
              </div>
              <span className="text-sm font-mono font-extrabold text-secondary tabular-nums">
                {fuelLitresPerDay} Litres / Day
              </span>
            </div>

            <div className="space-y-1.5">
              <input
                type="range"
                min="0"
                max="15"
                step="1"
                value={fuelLitresPerDay}
                onChange={(e) => setFuelLitresPerDay(parseInt(e.target.value, 10))}
                aria-label="Daily generator fuel consumption in litres"
                className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <div className="flex justify-between text-[11px] font-mono text-text-muted tabular-nums">
                <span>0L (Off)</span>
                <span>5L/day (Home)</span>
                <span>10L/day</span>
                <span>15L/day (Comm)</span>
              </div>
            </div>

            {/* Unboxed ROI Ledger Strip */}
            <div className="grid grid-cols-3 divide-x divide-outline-variant/30 border-y border-outline-variant/30 py-3 text-center">
              <div className="px-2">
                <span className="text-[11px] text-text-muted block">Monthly Fuel Saved</span>
                <span className="text-base sm:text-lg font-extrabold text-primary font-mono tabular-nums">
                  ${monthlyFuelSavedUsd}/mo
                </span>
              </div>
              <div className="px-2">
                <span className="text-[11px] text-text-muted block">Annual USD Saved</span>
                <span className="text-base sm:text-lg font-extrabold text-primary font-mono tabular-nums">
                  ${annualFuelSavedUsd.toLocaleString()}/yr
                </span>
              </div>
              <div className="px-2">
                <span className="text-[11px] text-text-muted block">System Payback</span>
                <span className="text-base sm:text-lg font-extrabold text-secondary font-mono tabular-nums">
                  {paybackMonths > 0 ? `~${paybackMonths} Mos` : 'Immediate'}
                </span>
              </div>
            </div>
          </div>

          {/* Section 4: Engineering Hotline & Audit Notice */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-on-surface-variant">
            <div className="space-y-1">
              <span className="font-bold text-on-surface block">Need an on-site switchboard & borehole starting-current audit?</span>
              <p className="text-text-muted">Certified engineers inspect distribution boards across Greater Harare.</p>
            </div>
            <a
              href={`tel:${SHOWROOM_CONTACT.econetClean}`}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-bold shrink-0 transition-colors border border-outline-variant/30 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[16px]">call</span>
              <span className="font-mono tabular-nums">{SHOWROOM_CONTACT.econet}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Sticky Engineering Output & Autonomy Panel (Single Surface — No Nested Box) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
          <div className="bg-surface-white rounded-2xl shadow-solar-sm p-6 sm:p-7 border border-border-subtle space-y-5">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-secondary">
                  {currentTier.tierName} · {currentTier.label}
                </span>
                <span className="text-primary font-semibold">
                  Eastlea Hub Stock
                </span>
              </div>
              <h3 className="font-headline-sm text-on-surface text-balance">
                {currentTier.headline}
              </h3>
              <p className="font-body-sm text-text-muted mt-1 leading-relaxed text-pretty">
                {currentTier.description}
              </p>
              <div className="mt-3 flex items-baseline justify-between pt-2 border-t border-outline-variant/20">
                <span className="text-xs text-text-muted font-semibold">Turnkey Estimate</span>
                <span className="text-2xl font-black text-primary font-mono tabular-nums">{currentTier.estimatedCost}</span>
              </div>
            </div>

            {/* Live Engineering Telemetry Readout (Unboxed Hairline Section) */}
            <div className="border-y border-outline-variant/25 py-4 space-y-3.5 text-xs">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-on-surface">Inverter Peak Load Margin</span>
                  <span className="font-mono tabular-nums text-primary">
                    {calculatedTotalWatts}W / {currentTier.inverterContinuousWatts}W ({inverterUtilizationPct}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ${
                      inverterUtilizationPct > 85 ? 'bg-solar-amber' : 'bg-primary'
                    }`}
                    style={{ width: `${inverterUtilizationPct}%` }}
                  />
                </div>
                <span className="text-[11px] text-text-muted block">
                  {inverterUtilizationPct > 85
                    ? 'High concurrent load — staggered borehole/kitchen start recommended'
                    : 'Optimal inverter headroom for borehole pump & compressor surge'}
                </span>
              </div>

              <div className="pt-2.5 border-t border-outline-variant/20 flex items-center justify-between">
                <div>
                  <span className="text-text-muted block">Overnight LiFePO4 Autonomy</span>
                  <span className="font-semibold text-on-surface">
                    {currentTier.batteryUsableKwh} kWh Usable (90% DoD)
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-extrabold font-mono text-primary tabular-nums">
                    ~{estimatedOvernightHours} hrs
                  </span>
                  <span className="block text-[10px] text-text-muted">No-Sun Reserve</span>
                </div>
              </div>
            </div>

            {/* Hardware specifications list with 12-col hairline dividers */}
            <div className="divide-y divide-outline-variant/15 text-xs">
              <div className="py-2.5 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">Hybrid Inverter</span>
                <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{currentTier.recommendedInverter}</span>
              </div>

              <div className="py-2.5 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">LiFePO4 Storage</span>
                <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{currentTier.recommendedBattery}</span>
              </div>

              <div className="py-2.5 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">Solar PV Array</span>
                <span className="col-span-7 font-semibold text-on-surface text-right tabular-nums">{currentTier.recommendedPanels}</span>
              </div>

              <div className="py-2.5 grid grid-cols-12 gap-3 items-baseline">
                <span className="col-span-5 font-medium text-text-muted">Generator Offset</span>
                <span className="col-span-7 font-bold text-secondary text-right font-mono tabular-nums">
                  Saves ~${monthlyFuelSavedUsd}/mo ({paybackMonths} mo ROI)
                </span>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-2 flex flex-col gap-2">
              <a
                aria-label={`Inquire on WhatsApp for ${currentTier.powerRating}`}
                className="w-full min-h-[48px] py-3 px-4 bg-whatsapp-green hover:opacity-95 active:scale-[0.99] text-surface-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-solar-sm transition-all text-center text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp-green"
                href={`https://wa.me/${SHOWROOM_CONTACT.econetClean}?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chat</span>
                <span>Send {currentTier.powerRating} Spec & ROI to WhatsApp</span>
              </a>
              <div className="flex items-center justify-between text-[11px] text-text-muted pt-1">
                <span>5-Yr LiFePO4 Warranty</span>
                <span>·</span>
                <span>15-min Eastlea Engineer Response</span>
              </div>
              <p className="text-[11px] text-text-muted leading-relaxed pt-1 border-t border-outline-variant/20">
                Illustrative engineering estimate only. Actual autonomy, fuel savings, and final USD pricing depend on site survey, real load usage, and applicable ZIMRA VAT.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
