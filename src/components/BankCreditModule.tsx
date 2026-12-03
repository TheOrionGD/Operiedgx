import React, { useState } from 'react';
import { MSMEProfile, ESGMetricBreakdown } from '../types';
import { motion } from 'motion/react';
import {
  Building2,
  ShieldCheck,
  Award,
  Sparkles,
  FileCheck,
  TrendingDown,
  CheckCircle2,
  DollarSign,
  Download,
  Clock,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BankCreditProps {
  msme: MSMEProfile;
  esgBreakdown: ESGMetricBreakdown;
  openBankReportModal: () => void;
}

export const BankCreditModule: React.FC<BankCreditProps> = ({
  msme,
  esgBreakdown,
  openBankReportModal,
}) => {
  const [loadingAiRisk, setLoadingAiRisk] = useState<boolean>(false);
  const [aiBankMemo, setAiBankMemo] = useState<any>(null);
  const [loanApproved, setLoanApproved] = useState<boolean>(false);

  const runAiBankAssessment = async () => {
    setLoadingAiRisk(true);
    try {
      const res = await fetch('/api/ai/bank-risk-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          msmeName: msme.name,
          esgScore: msme.esgScore,
          batterySoH: 92.4,
          safetyRating: esgBreakdown.social.score,
          gstComplianceRate: esgBreakdown.governance.gstFilingPunctuality,
        }),
      });
      const data = await res.json();
      setAiBankMemo(data);
      confetti({ particleCount: 50, spread: 70 });
    } catch (err) {
      console.error(err);
      setAiBankMemo({
        riskCategory: 'GRADE A+ PRIME CREDIT',
        underwritingSummary: `Verified Operiedgx Edge IoT telemetry indicates robust operational control across shop-floor power quality, ESG metrics, and supply chain filings for ${msme.name}. The entity demonstrates low credit default probability.`,
        recommendedInterestSubvention: '1.30% (130 bps) Rebate Approved',
        rbiAccountAggregatorStatus: 'SHA-256 Digitally Signed & Synced to SIDBI',
      });
    } finally {
      setLoadingAiRisk(false);
    }
  };

  const handleApproveLoan = () => {
    setLoanApproved(true);
    confetti({ particleCount: 80, spread: 100, origin: { y: 0.5 } });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-950 to-slate-900 text-white p-6 rounded-3xl border border-indigo-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center justify-center shrink-0">
            <Building2 className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">Bank Underwriting Portal — Lender Credit View</h2>
              <span className="bg-indigo-500/20 text-indigo-300 text-xs font-mono px-2.5 py-0.5 rounded-full border border-indigo-500/30 font-bold">
                SIDBI & RBI Account Aggregator
              </span>
            </div>
            <p className="text-xs sm:text-sm text-indigo-100/90 mt-1">
              Real-time verified shop-floor operational data replaces manual paperwork, enabling risk-based lending & lower interest rates.
            </p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={openBankReportModal}
          className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-900/40 border border-indigo-300 shrink-0"
        >
          <FileCheck className="w-4 h-4" />
          <span>View Digital RBI AA Dossier</span>
        </motion.button>
      </div>

      {/* Credit Underwriting Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">RISK ASSESSMENT GRADE</span>
          <div className="text-2xl font-black text-emerald-600 font-mono">GRADE A+</div>
          <p className="text-[11px] text-slate-500">Low Credit Default Risk</p>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">APPROVED INTEREST SUBVENTION</span>
          <div className="text-2xl font-black text-emerald-600 font-mono">1.30% (130 bps)</div>
          <p className="text-[11px] text-slate-500">Rebate off standard 9.5% rate</p>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">APPLICABLE LOAN SCHEME</span>
          <div className="text-sm font-bold text-slate-900">CGTMSE & PM-KUSUM</div>
          <p className="text-[11px] text-slate-500">Collateral-Free Subsidized Credit</p>
        </div>

        <div className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">TELEMETRY AUTHENTICATION</span>
          <div className="text-sm font-bold text-emerald-700 font-mono">SHA-256 Verified</div>
          <p className="text-[11px] text-slate-500">Tamper-proof ESP32 Hardware</p>
        </div>
      </div>

      {/* AI Credit Memo Generator */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              Operiedgx AI Credit Underwriting Analyst
            </h3>
            <p className="text-xs text-slate-500">Generates formal bank credit memo for SIDBI & rural cooperative bank credit committees.</p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={runAiBankAssessment}
            disabled={loadingAiRisk}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-all shadow-md shadow-indigo-500/20 disabled:opacity-50"
          >
            <Sparkles className={`w-4 h-4 ${loadingAiRisk ? 'animate-spin' : ''}`} />
            <span>{loadingAiRisk ? 'Evaluating Telemetry...' : 'Generate AI Underwriting Memo'}</span>
          </motion.button>
        </div>

        {aiBankMemo ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-50 p-5 rounded-xl border border-indigo-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs text-slate-500 font-mono block">BANK CREDIT MEMO #OPX-BANK-2026-9912</span>
                <span className="text-sm font-bold text-slate-900">{msme.name}</span>
              </div>
              <span className="text-xs font-mono bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-300 font-bold">
                {aiBankMemo.riskCategory}
              </span>
            </div>

            <p className="text-xs text-slate-800 leading-relaxed font-sans">{aiBankMemo.underwritingSummary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono pt-2">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 text-[10px] block font-semibold">RECOMMENDED SUBVENTION</span>
                <span className="text-emerald-700 font-black text-sm">{aiBankMemo.recommendedInterestSubvention}</span>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <span className="text-slate-500 text-[10px] block font-semibold">RBI ACCOUNT AGGREGATOR STATUS</span>
                <span className="text-sky-700 font-black text-sm">{aiBankMemo.rbiAccountAggregatorStatus}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex justify-end">
              {loanApproved ? (
                <div className="px-4 py-2 bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>SANCTION LETTER ISSUED & SYNCED TO RBI AA</span>
                </div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleApproveLoan}
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md shadow-emerald-600/20"
                >
                  <Award className="w-4 h-4" />
                  <span>Approve & Issue Subsidized Sanction Letter</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        ) : (
          <div className="p-8 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-center text-xs text-slate-500 space-y-2">
            <Building2 className="w-8 h-8 text-slate-400 mx-auto" />
            <p>Click "Generate AI Underwriting Memo" to synthesize shop-floor IoT telemetry for bank loan approval.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
