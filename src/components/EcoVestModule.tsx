import React, { useState } from 'react';
import { MSMEProfile, ESGMetricBreakdown } from '../types';
import { motion } from 'motion/react';
import {
  Leaf,
  Award,
  Zap,
  Building2,
  TrendingUp,
  Sliders,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  FileCheck2,
  Sun,
  BatteryCharging
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EcoVestProps {
  msme: MSMEProfile;
  esgBreakdown: ESGMetricBreakdown;
  openBankReportModal: () => void;
}

export const EcoVestModule: React.FC<EcoVestProps> = ({
  msme,
  esgBreakdown,
  openBankReportModal,
}) => {
  const [solarShare, setSolarShare] = useState<number>(38.5);
  const [powerFactor, setPowerFactor] = useState<number>(0.96);
  const [aiAdviceLoading, setAiAdviceLoading] = useState<boolean>(false);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);

  // Dynamic calculation of interest subvention rebate based on solar share & power factor
  const calculateSubventionBps = () => {
    let bps = 50; // base 0.50%
    if (solarShare > 30) bps += 30;
    if (solarShare > 50) bps += 20;
    if (powerFactor >= 0.95) bps += 30;
    return bps; // e.g. 130 bps = 1.30%
  };

  const calculatedSubvention = calculateSubventionBps();
  const calculatedInterestRate = (msme.baseInterestRate - calculatedSubvention / 100).toFixed(2);

  const generateAiEsgRecommendations = async () => {
    setAiAdviceLoading(true);
    try {
      const res = await fetch('/api/ai/esg-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          msmeName: msme.name,
          currentEsgScore: msme.esgScore,
          solarShare,
          powerFactor,
        }),
      });
      const data = await res.json();
      setAiAdvice(data.recommendation);
      confetti({ particleCount: 35, spread: 60 });
    } catch (err) {
      console.error(err);
      setAiAdvice(
        'Recommended: Install a 15kW rooftop solar PV array under PM-KUSUM subsidy to increase renewable share to 60%, boosting ESG score from 84 to 91 and securing an additional 20 bps interest subvention.'
      );
    } finally {
      setAiAdviceLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Module Title Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-emerald-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 flex items-center justify-center shrink-0">
            <Leaf className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">EcoVest — ESG Rating & Interest Subvention Engine</h2>
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-mono px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-bold">
                SIDBI & PM-KUSUM Aligned
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
              Converts shop-floor energy efficiency, power quality, and solar usage telemetry into verified bank credit score upgrades.
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={openBankReportModal}
          className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-900/40 border border-emerald-300 shrink-0"
        >
          <Award className="w-4 h-4" />
          <span>Export ESG Bank Certificate</span>
        </motion.button>
      </div>

      {/* Main Grid: Interactive ESG Subvention Calculator & Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Dynamic Simulator Controls */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-600" />
                Live Shop-Floor Green Telemetry Simulator
              </h3>
              <p className="text-xs text-slate-500">Adjust solar fraction & grid power factor to simulate interest rate savings</p>
            </div>
            <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-md border border-emerald-200">
              Score: {msme.esgScore}/100
            </span>
          </div>

          {/* Slider 1: Solar Power Share */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <div className="flex justify-between items-center text-xs font-medium">
              <span className="flex items-center gap-2 text-slate-800 font-bold">
                <Sun className="w-4 h-4 text-amber-500" />
                Rooftop Solar PV Share (% of Total Energy):
              </span>
              <span className="font-mono text-emerald-700 font-black text-sm">{solarShare.toFixed(1)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="0.5"
              value={solarShare}
              onChange={(e) => setSolarShare(Number(e.target.value))}
              className="w-full accent-emerald-600 bg-slate-200 rounded-lg cursor-pointer h-2"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>0% (Grid Only)</span>
              <span>30% (Standard Subvention Threshold)</span>
              <span>100% (Zero Carbon)</span>
            </div>
          </div>

          {/* Slider 2: Power Factor Correction */}
          <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
            <div className="flex justify-between items-center text-xs font-medium">
              <span className="flex items-center gap-2 text-slate-800 font-bold">
                <Zap className="w-4 h-4 text-cyan-600" />
                3-Phase Grid Power Factor (Lag/Lead):
              </span>
              <span className="font-mono text-cyan-700 font-black text-sm">{powerFactor.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.75"
              max="0.99"
              step="0.01"
              value={powerFactor}
              onChange={(e) => setPowerFactor(Number(e.target.value))}
              className="w-full accent-cyan-600 bg-slate-200 rounded-lg cursor-pointer h-2"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span className="text-rose-600">0.75 (Utility Penalty)</span>
              <span className="text-amber-600">0.90 (Baseline)</span>
              <span className="text-emerald-600">0.99 (Optimal Efficiency)</span>
            </div>
          </div>

          {/* Dynamic Calculated Results Box */}
          <div className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-emerald-800 uppercase">CALCULATED INTEREST SUBVENTION</span>
              <span className="text-xs font-mono bg-emerald-600 text-white font-bold px-2.5 py-0.5 rounded-full">
                {(calculatedSubvention / 100).toFixed(2)}% REBATE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <div>
                <span className="text-[10px] text-slate-500 block font-mono">STANDARD BANK RATE</span>
                <span className="text-xl font-black text-slate-900 font-mono">{msme.baseInterestRate}%</span>
              </div>
              <div>
                <span className="text-[10px] text-emerald-700 block font-mono font-bold">SUBSIDIZED RATE</span>
                <span className="text-2xl font-black text-emerald-700 font-mono">{calculatedInterestRate}%</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 leading-snug">
              Annual Interest Cost Saved on ₹25 Lakh SIDBI Working Capital Loan: <strong className="text-emerald-800">₹{(2500000 * (calculatedSubvention / 10000)).toLocaleString('en-IN')} / Year</strong>.
            </p>
          </div>
        </div>

        {/* Right Column: AI ESG Recommendation & Breakdown */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          {/* AI Advice Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Operiedgx AI ESG Advisor
              </h3>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={generateAiEsgRecommendations}
                disabled={aiAdviceLoading}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all shadow-sm disabled:opacity-50 flex items-center gap-1.5"
              >
                <Sparkles className={`w-3.5 h-3.5 ${aiAdviceLoading ? 'animate-spin' : ''}`} />
                <span>{aiAdviceLoading ? 'Analyzing...' : 'Generate Plan'}</span>
              </motion.button>
            </div>

            {aiAdvice ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl text-xs text-emerald-900 leading-relaxed font-sans"
              >
                {aiAdvice}
              </motion.div>
            ) : (
              <p className="text-xs text-slate-500 leading-relaxed">
                Click "Generate Plan" to receive actionable, AI-driven recommendations to boost your ESG score above 90 and unlock maximum interest rate subvention.
              </p>
            )}

            {/* Breakdown Pillars */}
            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs font-mono">
              <div className="flex justify-between items-center p-2 bg-slate-50 rounded-lg">
                <span className="text-slate-600 font-semibold">Environmental Score:</span>
                <span className="font-bold text-emerald-700">{esgBreakdown.environmental.score}/100</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-50 rounded-lg">
                <span className="text-slate-600 font-semibold">Social & Safety Score:</span>
                <span className="font-bold text-sky-700">{esgBreakdown.social.score}/100</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-slate-50 rounded-lg">
                <span className="text-slate-600 font-semibold">Governance & GST Filing:</span>
                <span className="font-bold text-purple-700">{esgBreakdown.governance.score}/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
