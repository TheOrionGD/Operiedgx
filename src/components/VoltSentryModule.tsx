import React, { useState } from 'react';
import { MSMEProfile, EVBatteryVehicle } from '../types';
import { motion } from 'motion/react';
import {
  BatteryCharging,
  ShieldCheck,
  Zap,
  FileCheck2,
  RefreshCw,
  AlertTriangle,
  Building2,
  CheckCircle,
  Truck,
  Flame,
  Award,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface VoltSentryProps {
  msme: MSMEProfile;
  evFleet: EVBatteryVehicle[];
  setEvFleet: React.Dispatch<React.SetStateAction<EVBatteryVehicle[]>>;
  openBankReportModal: () => void;
}

export const VoltSentryModule: React.FC<VoltSentryProps> = ({
  msme,
  evFleet,
  setEvFleet,
  openBankReportModal,
}) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(evFleet[0]?.id || '');

  const activeEv = evFleet.find((v) => v.id === selectedVehicleId) || evFleet[0];

  const handleGenerateBankCert = (vehicleId: string) => {
    setEvFleet((prev) =>
      prev.map((v) => {
        if (v.id === vehicleId) {
          return {
            ...v,
            bankCertificateGenerated: true,
            refinanceStatus: 'ELIGIBLE',
            certificateRef: `RBI-AA-CERT-VOLTSENTRY-2026-${Math.floor(1000 + Math.random() * 9000)}`,
          };
        }
        return v;
      })
    );
    confetti({ particleCount: 40, spread: 60 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-orange-900 to-slate-900 text-white p-6 rounded-3xl border border-amber-700/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center shrink-0">
            <BatteryCharging className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">VoltSentry — Retrofit EV Battery Health & Refinancing Kit</h2>
              <span className="bg-amber-500/20 text-amber-300 text-xs font-mono px-2.5 py-0.5 rounded-full border border-amber-500/30 font-bold">
                Non-CAN & CAN EV Loaders
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-100/90 mt-1">
              Provides verified battery State of Health (SoH) certificates so banks and NBFCs can refinance EV loaders and e-rickshaws.
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={openBankReportModal}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-amber-900/40 border border-amber-300 shrink-0"
        >
          <Award className="w-4 h-4" />
          <span>Export RBI AA Battery Cert</span>
        </motion.button>
      </div>

      {/* Fleet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {evFleet.map((ev) => {
          const isSelected = ev.id === selectedVehicleId;
          return (
            <motion.div
              key={ev.id}
              whileHover={{ y: -3 }}
              onClick={() => setSelectedVehicleId(ev.id)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'bg-white border-amber-500 shadow-md ring-2 ring-amber-400/40'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-amber-600" />
                    <span className="font-bold text-sm text-slate-900 font-mono">{ev.vehicleNo}</span>
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                      ev.refinanceStatus === 'REFINANCED'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : ev.refinanceStatus === 'ELIGIBLE'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-rose-100 text-rose-800 border border-rose-300'
                    }`}
                  >
                    {ev.refinanceStatus}
                  </span>
                </div>

                <div className="mt-3 text-xs text-slate-600 space-y-1">
                  <div>Type: <strong className="text-slate-800">{ev.vehicleType}</strong></div>
                  <div>Retrofit Kit: <code className="text-amber-800 font-mono font-bold">{ev.retrofitKitNo}</code></div>
                  <div>Chemistry: <strong className="text-slate-800">{ev.batteryType}</strong></div>
                </div>

                {/* Battery Metrics Grid */}
                <div className="mt-4 grid grid-cols-2 gap-2 text-center text-xs font-mono">
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-slate-500 block">STATE OF HEALTH</span>
                    <span className="text-lg font-black text-emerald-600">{ev.stateOfHealth}%</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-slate-500 block">CHARGE SOC</span>
                    <span className="text-lg font-black text-amber-600">{ev.stateOfCharge}%</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-slate-500 block">CYCLE COUNT</span>
                    <span className="text-sm font-extrabold text-slate-800">{ev.chargeCycles}</span>
                  </div>
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                    <span className="text-[10px] text-slate-500 block">MAX CELL TEMP</span>
                    <span className="text-sm font-extrabold text-amber-700">{ev.cellTempMax}°C</span>
                  </div>
                </div>
              </div>

              {/* Certificate Action */}
              <div>
                {ev.bankCertificateGenerated ? (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-300 rounded-xl text-[11px] font-mono text-emerald-800 flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Bank Cert Verified
                    </span>
                    <span className="text-[9px] text-slate-500">{ev.certificateRef.slice(-8)}</span>
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleGenerateBankCert(ev.id);
                    }}
                    className="w-full py-2 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Generate Bank Refinancing Cert</span>
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Deep Inspection Panel for Selected Vehicle */}
      {activeEv && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-600" />
                Live Telemetry & Shunt Current Diagnostics ({activeEv.vehicleNo})
              </h3>
              <p className="text-xs text-slate-500">Operiedgx Retrofit Shunt + Temperature Sensor Hardware Feed</p>
            </div>
            <span className="text-xs font-mono bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md border border-emerald-200 font-bold">
              Thermal Runaway Protected
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-slate-500 text-[10px]">CURRENT SHUNT PEAK</span>
              <div className="text-2xl font-black text-slate-900">{activeEv.shuntCurrentMax} A</div>
              <p className="text-[10px] text-slate-500">Non-invasive Hall/Shunt sensor</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-slate-500 text-[10px]">BATTERY SOH DEGREE</span>
              <div className="text-2xl font-black text-emerald-600">{activeEv.stateOfHealth}%</div>
              <p className="text-[10px] text-emerald-700 font-semibold">Exceeds 80% bank threshold</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-slate-500 text-[10px]">THERMAL STATUS</span>
              <div className="text-2xl font-black text-amber-600">{activeEv.cellTempMax} °C</div>
              <p className="text-[10px] text-slate-500">Optimal operating range (&lt; 45°C)</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-slate-500 text-[10px]">BANK REFINANCE VALUE</span>
              <div className="text-2xl font-black text-sky-700">₹1,85,000</div>
              <p className="text-[10px] text-sky-600 font-semibold">Approved under CGTMSE</p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
