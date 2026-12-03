import React, { useState, useEffect } from 'react';
import { MSMEProfile, IoTGatewayTelemetry, ModuleType } from '../types';
import { motion } from 'motion/react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  Cpu,
  Leaf,
  MessageSquareCode,
  BatteryCharging,
  ShieldAlert,
  Building2,
  TrendingUp,
  Activity,
  Zap,
  CheckCircle2,
  AlertCircle,
  FileCheck2,
  ArrowRight,
  Gauge,
  Sparkles,
  ChevronRight,
  Radio,
  Award,
  BarChart3,
  Clock,
  Filter
} from 'lucide-react';

interface OverviewProps {
  msme: MSMEProfile;
  telemetry: IoTGatewayTelemetry;
  setActiveModule: (module: ModuleType) => void;
  openBankReportModal: () => void;
}

const INITIAL_HISTORICAL_POWER_DATA = [
  { time: '00:00', totalKw: 6.2, solarKw: 0.0, gridKw: 6.2, voltage: 415.2, targetLimit: 32.0 },
  { time: '02:00', totalKw: 5.8, solarKw: 0.0, gridKw: 5.8, voltage: 416.0, targetLimit: 32.0 },
  { time: '04:00', totalKw: 6.5, solarKw: 0.0, gridKw: 6.5, voltage: 415.8, targetLimit: 32.0 },
  { time: '06:00', totalKw: 14.2, solarKw: 1.5, gridKw: 12.7, voltage: 414.5, targetLimit: 32.0 },
  { time: '08:00', totalKw: 28.4, solarKw: 6.8, gridKw: 21.6, voltage: 413.8, targetLimit: 32.0 },
  { time: '10:00', totalKw: 36.8, solarKw: 14.2, gridKw: 22.6, voltage: 412.9, targetLimit: 32.0 },
  { time: '12:00', totalKw: 31.2, solarKw: 16.5, gridKw: 14.7, voltage: 415.0, targetLimit: 32.0 },
  { time: '14:00', totalKw: 38.5, solarKw: 15.1, gridKw: 23.4, voltage: 413.2, targetLimit: 32.0 },
  { time: '16:00', totalKw: 34.0, solarKw: 8.4, gridKw: 25.6, voltage: 414.1, targetLimit: 32.0 },
  { time: '18:00', totalKw: 22.1, solarKw: 1.2, gridKw: 20.9, voltage: 415.5, targetLimit: 32.0 },
  { time: '20:00', totalKw: 11.5, solarKw: 0.0, gridKw: 11.5, voltage: 416.2, targetLimit: 32.0 },
  { time: '22:00', totalKw: 7.0, solarKw: 0.0, gridKw: 7.0, voltage: 415.9, targetLimit: 32.0 },
];

export const OverviewModule: React.FC<OverviewProps> = ({
  msme,
  telemetry,
  setActiveModule,
  openBankReportModal,
}) => {
  const [chartMode, setChartMode] = useState<'power' | 'voltage' | 'grid_solar'>('power');
  const [chartTimeframe, setChartTimeframe] = useState<'24h' | 'shift' | 'live'>('24h');
  const [historicalData, setHistoricalData] = useState(INITIAL_HISTORICAL_POWER_DATA);

  // Update real-time live data point in history array on telemetry updates
  useEffect(() => {
    if (!telemetry || !telemetry.lastSyncTimestamp) return;

    setHistoricalData((prev) => {
      const nowTime = telemetry.lastSyncTimestamp.split(' ')[0] || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const solarEst = Math.max(0, Number((telemetry.powerKw * 0.38).toFixed(1)));
      const gridEst = Number((telemetry.powerKw - solarEst).toFixed(1));

      const newPoint = {
        time: nowTime,
        totalKw: telemetry.powerKw,
        solarKw: solarEst,
        gridKw: gridEst,
        voltage: telemetry.voltage,
        targetLimit: 32.0,
      };

      // Keep last 12 points for clean trend display
      const updated = [...prev.slice(1), newPoint];
      return updated;
    });
  }, [telemetry]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  };

  const CustomChartTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/95 text-white p-3 rounded-xl border border-slate-700 text-xs shadow-xl font-mono space-y-1">
          <p className="font-bold text-cyan-400 border-b border-slate-800 pb-1">Timestamp: {label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4 text-[11px]">
              <span style={{ color: entry.color }} className="font-medium">
                {entry.name}:
              </span>
              <span className="font-bold text-white">
                {entry.value} {entry.name.toLowerCase().includes('voltage') ? 'V' : 'kW'}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  // Compute key historical metrics
  const avgPower = (historicalData.reduce((acc, d) => acc + d.totalKw, 0) / historicalData.length).toFixed(1);
  const peakPower = Math.max(...historicalData.map((d) => d.totalKw)).toFixed(1);
  const totalSolarOffset = historicalData.reduce((acc, d) => acc + d.solarKw, 0).toFixed(1);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Hero MSME Command Center Banner */}
      <motion.div 
        variants={itemVariants}
        className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800"
      >
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-cyan-500/20 text-cyan-300 font-mono text-xs px-3 py-1 rounded-full border border-cyan-500/30 font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Idea Ref: {msme.ideaRefNo}
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 font-mono text-xs px-3 py-1 rounded-full border border-emerald-500/30 font-bold">
                {msme.industrySector}
              </span>
              <span className="bg-amber-500/20 text-amber-300 font-mono text-xs px-3 py-1 rounded-full border border-amber-500/30 font-bold">
                {msme.location}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {msme.name}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
              Unified Edge-AI Hardware & Multi-Agent Engine transforming traditional MSME shop-floors into credit-worthy, ESG-compliant, bankable operations.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300 pt-2">
              <div>Lender Partner: <strong className="text-white">{msme.bankName}</strong></div>
              <div>•</div>
              <div>RBI AA ID: <strong className="text-cyan-300">{msme.accountAggregatorId}</strong></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={openBankReportModal}
              className="px-5 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-xs rounded-2xl shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 border border-emerald-300/30"
            >
              <Award className="w-4 h-4 text-emerald-100" />
              <span>Export RBI AA Bank Dossier</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveModule('budget_feasibility')}
              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-2xl border border-white/20 backdrop-blur-md flex items-center justify-center gap-2 transition-all"
            >
              <span>View ₹15L Hackathon Budget</span>
              <ChevronRight className="w-4 h-4 text-cyan-300" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* 4 Core Pillars KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: EcoVest ESG Score */}
        <motion.div
          whileHover={{ y: -3 }}
          onClick={() => setActiveModule('ecovest')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">1. EcoVest ESG Rating</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Leaf className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 font-mono flex items-baseline gap-1">
              {msme.esgScore}
              <span className="text-xs text-slate-500 font-normal">/100</span>
            </div>
            <div className="flex items-center justify-between text-xs text-emerald-700 font-bold mt-1">
              <span>Grade AAA Prime</span>
              <span className="text-[11px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-mono">Subvention -1.30%</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${msme.esgScore}%` }} />
          </div>
        </motion.div>

        {/* KPI 2: SupplyAgent GST Working Capital */}
        <motion.div
          whileHover={{ y: -3 }}
          onClick={() => setActiveModule('supplyagent')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">2. Working Capital</span>
            <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 border border-sky-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageSquareCode className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 font-mono">
              ₹{(msme.gstRecoveredCapital / 100000).toFixed(2)}L
            </div>
            <div className="flex items-center justify-between text-xs text-sky-700 font-bold mt-1">
              <span>GST ITC Unlocked</span>
              <span className="text-[11px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded font-mono">WhatsApp Multi-Agent</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-sky-500 h-full rounded-full" style={{ width: '92%' }} />
          </div>
        </motion.div>

        {/* KPI 3: VoltSentry EV Battery SoH */}
        <motion.div
          whileHover={{ y: -3 }}
          onClick={() => setActiveModule('voltsentry')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">3. VoltSentry Fleet</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <BatteryCharging className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 font-mono">
              92.4% <span className="text-xs text-slate-500 font-normal">SoH</span>
            </div>
            <div className="flex items-center justify-between text-xs text-amber-700 font-bold mt-1">
              <span>{msme.evFleetCount} Retrofit Vehicles</span>
              <span className="text-[11px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded font-mono">SIDBI Eligible</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full" style={{ width: '92.4%' }} />
          </div>
        </motion.div>

        {/* KPI 4: CobotSight Safety & Rejection */}
        <motion.div
          whileHover={{ y: -3 }}
          onClick={() => setActiveModule('cobotsight')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md cursor-pointer transition-all space-y-3 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-mono">4. CobotSight Safety</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShieldAlert className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-black text-slate-900 font-mono text-emerald-600">
              0.4% <span className="text-xs text-slate-500 font-normal">Rejections</span>
            </div>
            <div className="flex items-center justify-between text-xs text-emerald-700 font-bold mt-1">
              <span>142 Days Zero Incidents</span>
              <span className="text-[11px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded font-mono">E-Stop &lt;50ms</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full" style={{ width: '98%' }} />
          </div>
        </motion.div>
      </motion.div>

      {/* Recharts Historical Trends Module for IoT Power Consumption */}
      <motion.div variants={itemVariants} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-50 text-cyan-700 border border-cyan-200 flex items-center justify-center font-bold shrink-0">
              <BarChart3 className="w-5 h-5 text-cyan-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">Historical IoT Power Consumption & Grid Analytics</h3>
                <span className="text-[10px] font-mono bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200 font-bold flex items-center gap-1">
                  <Radio className="w-2.5 h-2.5 text-emerald-600 animate-pulse" /> Live Recharts Telemetry
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time ESP32 edge telemetry logging historical load profiles, solar offsets, and 3-phase grid stability.
              </p>
            </div>
          </div>

          {/* Interactive Chart Mode Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 text-xs font-mono">
              <button
                onClick={() => setChartMode('power')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  chartMode === 'power'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Load Profile (kW)
              </button>
              <button
                onClick={() => setChartMode('grid_solar')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  chartMode === 'grid_solar'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Grid vs Solar Offset
              </button>
              <button
                onClick={() => setChartMode('voltage')}
                className={`px-3 py-1 rounded-lg font-bold transition-all ${
                  chartMode === 'voltage'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Voltage Stability (V)
              </button>
            </div>
          </div>
        </div>

        {/* Historical Summary Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] text-slate-500 block">CURRENT REAL-TIME LOAD</span>
            <span className="text-lg font-black text-cyan-700">{telemetry.powerKw} kW</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">ESP32 Shunt Sensor</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] text-slate-500 block">HISTORICAL AVERAGE LOAD</span>
            <span className="text-lg font-black text-slate-900">{avgPower} kW</span>
            <span className="text-[10px] text-emerald-600 block mt-0.5">Within 32 kW Demand Limit</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] text-slate-500 block">PEAK DEMAND SPIKE</span>
            <span className="text-lg font-black text-amber-700">{peakPower} kW</span>
            <span className="text-[10px] text-amber-600 block mt-0.5">Peak Load Alert Safe</span>
          </div>

          <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80">
            <span className="text-[10px] text-slate-500 block">CUMULATIVE SOLAR OFFSET</span>
            <span className="text-lg font-black text-emerald-600">{totalSolarOffset} kW</span>
            <span className="text-[10px] text-emerald-700 block mt-0.5">Subvention Grade AAA</span>
          </div>
        </div>

        {/* Recharts Container */}
        <div className="h-[280px] sm:h-[320px] w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            {chartMode === 'power' ? (
              <AreaChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotalKw" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorSolarKw" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} unit="kW" />
                <Tooltip content={<CustomChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Area
                  type="monotone"
                  dataKey="totalKw"
                  name="Total Power Load (kW)"
                  stroke="#0891b2"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorTotalKw)"
                />
                <Area
                  type="monotone"
                  dataKey="solarKw"
                  name="Solar PV Generation (kW)"
                  stroke="#059669"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorSolarKw)"
                />
                <Line
                  type="monotone"
                  dataKey="targetLimit"
                  name="Max Demand Limit (32 kW)"
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  dot={false}
                />
              </AreaChart>
            ) : chartMode === 'grid_solar' ? (
              <BarChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} unit="kW" />
                <Tooltip content={<CustomChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="gridKw" name="Grid Power Drawn (kW)" fill="#0284c7" radius={[4, 4, 0, 0]} />
                <Bar dataKey="solarKw" name="Solar Self-Consumption (kW)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={historicalData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                <YAxis domain={[400, 430]} stroke="#64748b" fontSize={11} tickLine={false} unit="V" />
                <Tooltip content={<CustomChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line
                  type="monotone"
                  dataKey="voltage"
                  name="3-Phase Line Voltage (V)"
                  stroke="#f59e0b"
                  strokeWidth={2.5}
                  dot={{ fill: '#f59e0b', r: 3 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Main Grid: Live Hardware Gateway & Module Navigation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: ESP32 Edge IoT Hardware Stream */}
        <motion.div variants={itemVariants} className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-cyan-50 text-cyan-700 border border-cyan-200 flex items-center justify-center font-bold">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Operiedgx ESP32 IoT Edge Gateway</h3>
                <p className="text-[11px] text-slate-500 font-mono">Shunt Sensor + Vibration + Thermal Feed</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold">
              <Radio className="w-3 h-3 text-emerald-600 animate-pulse" />
              <span>SYNCED</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase">3-PHASE VOLTAGE</span>
              <div className="text-xl font-bold text-slate-900">{telemetry.voltage} V</div>
              <span className="text-[10px] text-emerald-600 font-semibold">Grid Factor 0.98 (Stable)</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase">CURRENT SHUNT</span>
              <div className="text-xl font-bold text-cyan-700">{telemetry.currentShunt} A</div>
              <span className="text-[10px] text-cyan-600 font-semibold">Non-invasive Hall</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase">ACTIVE POWER</span>
              <div className="text-xl font-bold text-amber-700">{telemetry.powerKw} kW</div>
              <span className="text-[10px] text-amber-600 font-semibold">Peak Demand Alert Safe</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase">CORE VIBRATION</span>
              <div className="text-xl font-bold text-indigo-700">{telemetry.vibrationHz} Hz</div>
              <span className="text-[10px] text-emerald-600 font-semibold">Bearing Health Good</span>
            </div>
          </div>

          <div className="p-3.5 bg-cyan-50/70 border border-cyan-200 rounded-xl text-xs text-cyan-900 space-y-1 font-mono">
            <div className="flex justify-between items-center font-bold">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" /> Telemetry SHA-256 Digest
              </span>
              <span className="text-[10px] text-cyan-700">{telemetry.lastSyncTimestamp}</span>
            </div>
            <p className="text-[11px] text-cyan-800 leading-snug">
              Hardware logs cryptographically signed to ensure zero manual manipulation for SIDBI & RBI Account Aggregator underwriters.
            </p>
          </div>
        </motion.div>

        {/* Right Column: Operiedgx 4 Core Modules Quick Launch Grid */}
        <motion.div variants={itemVariants} className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                Operiedgx Unified Multi-Agent Modules
              </h3>
              <span className="text-xs text-slate-500 font-mono">Click to test live module</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {/* Module 1 */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                onClick={() => setActiveModule('ecovest')}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50/50 hover:border-emerald-300 cursor-pointer transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 group-hover:text-emerald-800">EcoVest</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-mono px-2 py-0.5 rounded font-bold">ESG & Subvention</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Real-time power quality & solar fraction telemetry converts operational green metrics into 1.30% interest rate rebate.
                </p>
              </motion.div>

              {/* Module 2 */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                onClick={() => setActiveModule('supplyagent')}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50/50 hover:border-sky-300 cursor-pointer transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 group-hover:text-sky-800">SupplyAgent</span>
                  <span className="text-[10px] bg-sky-100 text-sky-800 font-mono px-2 py-0.5 rounded font-bold">WhatsApp GST Agent</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Multi-agent AI automated WhatsApp chaser engages tier-2 suppliers in regional languages (Tamil/Hindi) to unlock GST ITC working capital.
                </p>
              </motion.div>

              {/* Module 3 */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                onClick={() => setActiveModule('voltsentry')}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50/50 hover:border-amber-300 cursor-pointer transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 group-hover:text-amber-800">VoltSentry</span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-mono px-2 py-0.5 rounded font-bold">EV Refinancing</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Retrofit kit for Non-CAN EV loaders & e-rickshaws. Measures battery State of Health (SoH) so banks can refinance old EV fleets.
                </p>
              </motion.div>

              {/* Module 4 */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                onClick={() => setActiveModule('cobotsight')}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-rose-50/50 hover:border-rose-300 cursor-pointer transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 group-hover:text-rose-800">CobotSight</span>
                  <span className="text-[10px] bg-rose-100 text-rose-800 font-mono px-2 py-0.5 rounded font-bold">Worker Safety Guard</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Camera + backup ultrasonic sensor halts dangerous heavy machinery in &lt;50ms when worker enters red zone, and cuts export defect rates.
                </p>
              </motion.div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
            <div>Cost Advantage: <strong>₹1.5 Lakhs vs ₹15 Lakhs</strong></div>
            <button
              onClick={() => setActiveModule('bank_credit')}
              className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 group"
            >
              <span>Bank Underwriting Portal</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
