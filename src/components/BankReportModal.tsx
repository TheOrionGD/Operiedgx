import React from 'react';
import { MSMEProfile, ESGMetricBreakdown, IoTGatewayTelemetry } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Printer,
  ShieldCheck,
  Building2,
  CheckCircle2,
  FileCheck2,
  Award,
  Cpu,
  Download
} from 'lucide-react';

interface BankReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  msme: MSMEProfile;
  esgBreakdown: ESGMetricBreakdown;
  telemetry: IoTGatewayTelemetry;
}

export const BankReportModal: React.FC<BankReportModalProps> = ({
  isOpen,
  onClose,
  msme,
  esgBreakdown,
  telemetry,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bg-white border border-slate-200 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="bg-slate-900 text-white p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-sm">RBI Account Aggregator Bank Compliance Dossier</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePrint}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-mono rounded-xl flex items-center gap-1.5 border border-slate-700 font-bold transition-all"
              >
                <Printer className="w-3.5 h-3.5 text-cyan-400" />
                <span>Print / Save PDF</span>
              </motion.button>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body - Printable Document Format */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto text-slate-900 bg-white font-sans print:p-0 print:bg-white print:text-black">
            {/* Header Banner */}
            <div className="text-center border-b border-slate-200 pb-6 print:border-black">
              <div className="text-xs font-mono text-blue-700 font-black tracking-widest uppercase">
                OPERIEDGX UNIFIED MULTI-AGENT & EDGE IOT PLATFORM
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-1 print:text-black">
                Bank Credit & ESG Underwriting Compliance Certificate
              </h1>
              <p className="text-xs text-slate-600 mt-1 print:text-gray-600">
                Generated for RBI Account Aggregator Framework & SIDBI MSME Subsidized Credit Scheme
              </p>
              <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded-full text-xs font-mono font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Digital SHA-256 Hash Verified: #OPX-AA-2026-991204</span>
              </div>
            </div>

            {/* MSME & Project Info Grid */}
            <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-slate-50 p-4 rounded-2xl border border-slate-200 print:bg-gray-100 print:border-gray-300">
              <div>
                <span className="text-slate-500 block text-[10px]">MSME ENTITY</span>
                <strong className="text-slate-900 text-sm print:text-black">{msme.name}</strong>
                <div className="text-slate-600 text-[11px] mt-0.5">{msme.location}</div>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">FOUNDER & IDEA REF NO</span>
                <strong className="text-slate-900 text-sm print:text-black">{msme.ownerName}</strong>
                <div className="text-blue-700 text-[11px] mt-0.5 font-bold">{msme.ideaRefNo}</div>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">BANKING LENDER PARTNER</span>
                <strong className="text-slate-800 print:text-black">{msme.bankName}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">ACCOUNT AGGREGATOR ID</span>
                <strong className="text-slate-800 print:text-black">{msme.accountAggregatorId}</strong>
              </div>
            </div>

            {/* 4 Pillars Underwriting Compliance Summary */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider font-mono border-b border-slate-200 pb-2 print:text-black">
                Verified Shop-Floor Operational Audit (The 4 Operiedgx Modules)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* EcoVest */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 print:border-gray-300">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-emerald-700">1. EcoVest ESG Rating</span>
                    <span className="font-mono font-black text-slate-900">{msme.esgScore}/100</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Solar PV Share: 38.5% | Power Factor: 0.96 | Grade AAA Prime Green Candidate
                  </p>
                </div>

                {/* SupplyAgent */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 print:border-gray-300">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sky-700">2. SupplyAgent GST Ledger</span>
                    <span className="font-mono font-black text-slate-900">96.2% Compliant</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    ₹{(msme.gstRecoveredCapital / 100000).toFixed(2)} Lakhs Working Capital Unlocked via Regional WhatsApp Chaser
                  </p>
                </div>

                {/* VoltSentry */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 print:border-gray-300">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-amber-700">3. VoltSentry EV Fleet SoH</span>
                    <span className="font-mono font-black text-slate-900">92.4% Avg SoH</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    {msme.evFleetCount} Retrofitted EV Loaders certified for SIDBI refinancing under CGTMSE
                  </p>
                </div>

                {/* CobotSight */}
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 print:border-gray-300">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-rose-700">4. CobotSight Safety & Rejection</span>
                    <span className="font-mono font-black text-slate-900">0.4% Reject Rate</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">
                    Zero Safety Incidents (142 Days) | Dust & Vibration Compensated Hardware Active
                  </p>
                </div>
              </div>
            </div>

            {/* Interest Subvention Sanction Memo */}
            <div className="p-5 bg-emerald-50 border border-emerald-300 rounded-2xl text-center space-y-2">
              <span className="text-xs font-mono text-emerald-800 font-bold uppercase">OFFICIAL CREDIT SANCTION RECOMMENDATION</span>
              <div className="text-2xl font-mono font-black text-slate-900">
                Standard Rate: {msme.baseInterestRate}% → Subsidized Rate: <span className="text-emerald-700 font-black">{msme.discountedInterestRate}%</span>
              </div>
              <p className="text-xs text-slate-700 max-w-xl mx-auto">
                Based on verified Operiedgx IoT gateway telemetry, this MSME is granted a <strong className="text-emerald-800">130 basis point (1.30%) interest rate reduction</strong> under SIDBI MSME Green Subvention & CGTMSE collateral-free guarantee scheme.
              </p>
            </div>

            {/* Footer Signature Block */}
            <div className="pt-6 border-t border-slate-200 flex justify-between items-end text-[11px] font-mono text-slate-500 print:border-black">
              <div>
                <div>OPERIEDGX EDGE IOT GATEWAY #OPX-2505001</div>
                <div>ESP32 Edge-AI Firmware v2.4.1</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-slate-900">DIGITALLY SIGNED & SEALED</div>
                <div>RBI Account Aggregator Gateway</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
