import React from 'react';
import { ModuleType, MSMEProfile } from '../types';
import { motion } from 'motion/react';
import {
  Cpu,
  Leaf,
  MessageSquareCode,
  BatteryCharging,
  ShieldAlert,
  Building2,
  DollarSign,
  Activity,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Sliders,
  FileSpreadsheet,
  Zap
} from 'lucide-react';

interface NavbarProps {
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
  selectedMsme: MSMEProfile;
  setSelectedMsme: (msme: MSMEProfile) => void;
  msmeList: MSMEProfile[];
  iotConnected: boolean;
  toggleIotConnection: () => void;
  openBankReportModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeModule,
  setActiveModule,
  selectedMsme,
  setSelectedMsme,
  msmeList,
  iotConnected,
  toggleIotConnection,
  openBankReportModal,
}) => {
  const navItems: { id: ModuleType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'overview', label: 'Command Center', icon: <Activity className="w-4 h-4" /> },
    { id: 'ecovest', label: 'EcoVest (ESG & Credit)', icon: <Leaf className="w-4 h-4 text-emerald-600" />, badge: 'Bank-Ready' },
    { id: 'supplyagent', label: 'SupplyAgent (GST Chase)', icon: <MessageSquareCode className="w-4 h-4 text-sky-600" />, badge: 'Multi-Agent' },
    { id: 'voltsentry', label: 'VoltSentry (EV Fleet)', icon: <BatteryCharging className="w-4 h-4 text-amber-600" /> },
    { id: 'cobotsight', label: 'CobotSight (Safety & Quality)', icon: <ShieldAlert className="w-4 h-4 text-rose-600" /> },
    { id: 'bank_credit', label: 'Bank Underwriting Portal', icon: <Building2 className="w-4 h-4 text-indigo-600" /> },
    { id: 'budget_feasibility', label: 'Budget & Proposal', icon: <DollarSign className="w-4 h-4 text-purple-600" /> },
  ];

  return (
    <header id="operiedgx-header" className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 text-slate-900 sticky top-0 z-40 shadow-sm transition-all">
      {/* Top Govt / Hackathon Banner */}
      <div className="bg-gradient-to-r from-amber-700 via-orange-700 to-amber-800 px-4 py-1.5 text-xs text-white font-medium flex flex-wrap items-center justify-between gap-2 shadow-inner">
        <div className="flex items-center gap-2">
          <span className="bg-black/25 px-2 py-0.5 rounded text-[11px] font-mono tracking-wider font-semibold">MSME Idea Hackathon 6.0</span>
          <span>Ministry of MSME, Govt. of India | KR-SIIF</span>
          <span className="hidden sm:inline text-amber-100 font-mono">| Ref: 26INC06TN031741</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="bg-white/20 px-2.5 py-0.5 rounded border border-white/30 font-semibold text-[11px] text-amber-50">
            10x Cost Saving: ₹1.5L Retrofit Kit vs ₹15L Replacement
          </span>
        </div>
      </div>

      {/* Main Navbar Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand & Identity */}
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 3 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/20 ring-2 ring-cyan-100"
          >
            <Cpu className="w-6 h-6" />
          </motion.div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black tracking-tight text-slate-900 font-mono">OPERIEDGX</h1>
              <span className="text-[10px] bg-cyan-50 text-cyan-700 font-bold px-2.5 py-0.5 rounded-full border border-cyan-200 uppercase tracking-wider">
                Edge IoT & Multi-Agent
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">Unified Shop-Floor Operations to Bank Underwriting Engine</p>
          </div>
        </div>

        {/* MSME Switcher & Live Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* MSME Dropdown Switcher */}
          <div className="flex items-center gap-2 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/90 shadow-inner">
            <Sliders className="w-3.5 h-3.5 text-slate-500 ml-1" />
            <select
              value={selectedMsme.id}
              onChange={(e) => {
                const found = msmeList.find((m) => m.id === e.target.value);
                if (found) setSelectedMsme(found);
              }}
              className="bg-transparent text-xs text-slate-800 font-bold focus:outline-none cursor-pointer pr-2"
            >
              {msmeList.map((m) => (
                <option key={m.id} value={m.id} className="bg-white text-slate-800">
                  {m.name} ({m.location.split(',')[0]})
                </option>
              ))}
            </select>
          </div>

          {/* IoT Controller Live Stream Badge */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={toggleIotConnection}
            title="Toggle simulated ESP32 Edge IoT gateway stream"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all border shadow-sm ${
              iotConnected
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                : 'bg-rose-50 border-rose-300 text-rose-800 hover:bg-rose-100'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${iotConnected ? 'bg-emerald-500 animate-pulse' : 'bg-rose-500'}`} />
            <span>OPX-2505001 ({iotConnected ? 'LIVE' : 'OFFLINE'})</span>
            <RefreshCw className={`w-3 h-3 text-slate-500 ${iotConnected ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
          </motion.button>

          {/* Bank Report Action Button */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={openBankReportModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all border border-blue-400/30"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>RBI AA Bank Report</span>
          </motion.button>
        </div>
      </div>

      {/* Nav Tabs Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto no-scrollbar border-t border-slate-200/80">
        <div className="flex space-x-1 py-1.5">
          {navItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id)}
                className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono border ${
                    isActive 
                      ? 'bg-slate-800 text-cyan-300 border-slate-700' 
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
