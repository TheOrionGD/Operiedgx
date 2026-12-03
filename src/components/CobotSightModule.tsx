import React, { useState, useEffect } from 'react';
import { MSMEProfile } from '../types';
import { motion } from 'motion/react';
import {
  ShieldAlert,
  Eye,
  Video,
  AlertTriangle,
  CheckCircle,
  Power,
  Sliders,
  Wind,
  Activity,
  Award,
  Zap
} from 'lucide-react';

interface CobotSightProps {
  msme: MSMEProfile;
}

export const CobotSightModule: React.FC<CobotSightProps> = ({ msme }) => {
  const [workerDistance, setWorkerDistance] = useState<number>(2.4); // meters
  const [dustCompensation, setDustCompensation] = useState<boolean>(true);
  const [eStopTriggered, setEStopTriggered] = useState<boolean>(false);
  const [defectsDetectedToday, setDefectsDetectedToday] = useState<number>(3);

  // Auto-manage E-Stop based on proximity distance
  useEffect(() => {
    if (workerDistance < 0.9) {
      setEStopTriggered(true);
    } else {
      setEStopTriggered(false);
    }
  }, [workerDistance]);

  const getZoneStatus = () => {
    if (workerDistance < 0.9)
      return {
        zone: 'RED HAZARD',
        color: 'text-rose-700 bg-rose-50 border-rose-300',
        msg: 'EMERGENCY E-STOP TRIGGERED! Machine Halted (<50ms)',
      };
    if (workerDistance < 1.8)
      return {
        zone: 'YELLOW WARNING',
        color: 'text-amber-800 bg-amber-50 border-amber-300',
        msg: 'Worker In Proximity. Machine Speed Throttled 50%',
      };
    return {
      zone: 'GREEN SAFE',
      color: 'text-emerald-800 bg-emerald-50 border-emerald-300',
      msg: 'Safe Operator Clearance. Full Speed Production',
    };
  };

  const currentZone = getZoneStatus();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-rose-900 via-rose-950 to-slate-900 text-white p-6 rounded-3xl border border-rose-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-400/30 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">CobotSight — Worker Safety & Export Quality Guard</h2>
              <span className="bg-rose-500/20 text-rose-300 text-xs font-mono px-2.5 py-0.5 rounded-full border border-rose-500/30 font-bold">
                Dust & High-Vibration Tolerant
              </span>
            </div>
            <p className="text-xs sm:text-sm text-rose-100/90 mt-1">
              Camera + backup ultrasonic sensors halt dangerous machinery instantly if a worker gets too close, and eliminates export rejection rates.
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 text-xs font-mono flex items-center gap-4 shrink-0">
          <div>
            <span className="text-rose-200 text-[10px] block">EXPORT REJECT RATE</span>
            <span className="text-emerald-300 font-bold text-sm">0.4% (Down from 7.0%)</span>
          </div>
          <div className="h-6 w-px bg-white/20" />
          <div>
            <span className="text-rose-200 text-[10px] block">ZERO SAFETY INCIDENTS</span>
            <span className="text-sky-300 font-bold text-sm">142 Days</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Proximity & Safety Camera Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Live Simulated Camera View */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-rose-600" />
              <h3 className="text-sm font-bold text-slate-900">Live Workshop Safety Feed & Zone Radar</h3>
            </div>
            <span className={`text-[10px] font-mono px-2.5 py-1 rounded font-bold border ${currentZone.color}`}>
              {currentZone.zone}
            </span>
          </div>

          {/* Simulated Camera Feed Canvas Container */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 relative min-h-[260px] flex flex-col items-center justify-between overflow-hidden text-white shadow-inner">
            {/* Dust / Optical Noise Layer Overlay */}
            {dustCompensation && (
              <div className="absolute inset-0 bg-amber-500/5 backdrop-blur-[0.5px] pointer-events-none flex items-center justify-center">
                <span className="absolute top-2 right-2 text-[10px] font-mono bg-amber-950/80 text-amber-300 px-2 py-0.5 rounded border border-amber-700 flex items-center gap-1">
                  <Wind className="w-3 h-3 text-amber-400" /> Ultrasonic Dust Filter Active
                </span>
              </div>
            )}

            {/* Radar Proximity Rings Diagram */}
            <div className="w-full flex flex-col items-center my-4 space-y-4 relative z-10">
              <div className="flex items-center justify-center gap-8">
                {/* Heavy Machine Representation */}
                <motion.div
                  animate={eStopTriggered ? { scale: [1, 1.03, 1] } : {}}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className={`p-5 rounded-2xl border-2 font-mono text-center transition-all ${
                    eStopTriggered
                      ? 'bg-rose-950 border-rose-500 text-rose-200'
                      : 'bg-slate-950 border-cyan-500 text-cyan-200'
                  }`}
                >
                  <Power className={`w-8 h-8 mx-auto mb-1 ${eStopTriggered ? 'text-rose-400' : 'text-emerald-400'}`} />
                  <div className="text-xs font-bold">HEAVY PRESS MACHINE #04</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    {eStopTriggered ? 'EMERGENCY STOPPED' : 'RUNNING (1,200 RPM)'}
                  </div>
                </motion.div>

                {/* Worker Proximity Distance Visualizer */}
                <div className="flex flex-col items-center">
                  <div className="text-xs font-mono text-slate-300 font-bold mb-1">
                    Distance: <span className="text-cyan-400 text-sm font-bold">{workerDistance.toFixed(2)}m</span>
                  </div>
                  <div className="w-32 h-2.5 bg-slate-800 rounded-full overflow-hidden relative border border-slate-700">
                    <div
                      className={`h-full transition-all ${
                        workerDistance < 0.9 ? 'bg-rose-500' : workerDistance < 1.8 ? 'bg-amber-400' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${Math.min(100, (workerDistance / 3.5) * 100)}%` }}
                    />
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 mt-1">Ultrasonic Sensor #OPX-ULT01</span>
                </div>
              </div>

              {/* Status Alert Ribbon */}
              <div className={`w-full p-3 rounded-xl border text-xs font-mono font-semibold text-center ${currentZone.color}`}>
                {currentZone.msg}
              </div>
            </div>
          </div>

          {/* Interactive Worker Distance Slider */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2 text-xs">
            <div className="flex justify-between font-medium text-slate-800">
              <span className="font-bold">Simulate Worker Distance to Machine:</span>
              <span className="font-mono text-cyan-700 font-black">{workerDistance.toFixed(2)} meters</span>
            </div>
            <input
              type="range"
              min="0.4"
              max="3.5"
              step="0.1"
              value={workerDistance}
              onChange={(e) => setWorkerDistance(Number(e.target.value))}
              className="w-full accent-rose-600 bg-slate-200 rounded-lg cursor-pointer h-2"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span className="text-rose-600 font-bold">0.4m (Red E-Stop Zone)</span>
              <span className="text-amber-600 font-bold">1.5m (Yellow Throttle Zone)</span>
              <span className="text-emerald-600 font-bold">3.5m (Green Safe)</span>
            </div>
          </div>
        </div>

        {/* Right Col: Defect Rejection & Filter Controls */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Eye className="w-4 h-4 text-emerald-600" />
                Optical Defect Inspection (Export Grade)
              </h3>
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                Active
              </span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">Harsh Workshop Noise Compensator</span>
                  <button
                    onClick={() => setDustCompensation(!dustCompensation)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                      dustCompensation ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {dustCompensation ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Fuses optical vision with backup ultrasonic sensors to prevent false alarms in heavy dust and machine vibration environments.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between font-mono">
                  <span className="text-slate-500 text-[11px]">DEFECTS PREVENTED TODAY</span>
                  <span className="text-emerald-700 font-black text-sm">{defectsDetectedToday} Items</span>
                </div>
                <div className="text-[11px] text-slate-600 leading-snug">
                  Real-time edge AI scans surface cracks & dimensional tolerances before export packaging, keeping reject rates under <strong className="text-emerald-700">0.4%</strong>.
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 text-[11px] font-mono text-slate-500 space-y-1">
            <div className="flex justify-between">
              <span>HARDWARE RESPONSE TIME:</span>
              <span className="text-emerald-700 font-bold">&lt; 48 ms (Real-time Relay)</span>
            </div>
            <div className="flex justify-between">
              <span>WORKER SAFETY CERTIFICATION:</span>
              <span className="text-slate-800 font-semibold">ISO 13849-1 Category 3 Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
