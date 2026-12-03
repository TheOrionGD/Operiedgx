import React from 'react';
import { BUDGET_BREAKDOWN_SLIDE_DATA } from '../data/mockData';
import { motion } from 'motion/react';
import {
  DollarSign,
  Award,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Building2,
  FileText,
  ShieldCheck,
  TrendingUp,
  Leaf
} from 'lucide-react';

export const BudgetFeasibilityModule: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 text-white p-6 rounded-3xl border border-purple-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-400/30 flex items-center justify-center shrink-0">
            <DollarSign className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">Project Cost Breakup & Commercial Feasibility</h2>
              <span className="bg-purple-500/20 text-purple-300 text-xs font-mono px-2.5 py-0.5 rounded-full border border-purple-500/30 font-bold">
                MSME Idea Hackathon 6.0
              </span>
            </div>
            <p className="text-xs sm:text-sm text-purple-100/90 mt-1">
              Estimated Project Budget: <strong className="text-purple-300 font-mono">Rs. 13.50 Lakh GOI Assistance + Rs. 1.50 Lakh Incubatee Share = Rs. 15.00 Lakh Total</strong>
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 text-xs font-mono flex items-center gap-4 shrink-0">
          <div>
            <span className="text-purple-200 text-[10px] block">GOI ASSISTANCE</span>
            <span className="text-purple-300 font-bold text-sm">Rs. 13.50 Lakh</span>
          </div>
          <div className="h-6 w-px bg-white/20" />
          <div>
            <span className="text-purple-200 text-[10px] block">INCUBATEE SHARE</span>
            <span className="text-amber-300 font-bold text-sm">Rs. 1.50 Lakh</span>
          </div>
        </div>
      </div>

      {/* Official Project Cost Table (Exact Replica of Slide 5) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" />
            Estimated Project Cost Breakup (As per MSME Scheme Guidelines)
          </h3>
          <span className="text-xs font-mono text-slate-500">Ref No: 26INC06TN031741</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 border-b border-slate-200">
                <th className="p-3 border-r border-slate-200 w-12 text-center">S.No</th>
                <th className="p-3 border-r border-slate-200 font-bold">Particular / Item</th>
                <th className="p-3 border-r border-slate-200 text-right w-44 font-bold">Amount GOI Assistance (Rs. In Lakh) [A]</th>
                <th className="p-3 border-r border-slate-200 text-right w-40 font-bold">Incubatee Share (Rs. In Lakh) [B]</th>
                <th className="p-3 text-right w-36 font-bold">Total (Rs. In Lakh)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
              {BUDGET_BREAKDOWN_SLIDE_DATA.map((row) => (
                <tr key={row.itemNo} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3 border-r border-slate-200 text-center font-bold">{row.itemNo}</td>
                  <td className="p-3 border-r border-slate-200 font-sans leading-relaxed text-slate-900 font-medium">
                    {row.particulars}
                  </td>
                  <td className="p-3 border-r border-slate-200 text-right font-bold text-purple-700">
                    Rs. {row.goiAssistanceLakhs.toFixed(2)}
                  </td>
                  <td className="p-3 border-r border-slate-200 text-right font-bold text-amber-700">
                    Rs. {row.incubateeShareLakhs.toFixed(2)}
                  </td>
                  <td className="p-3 text-right font-bold text-slate-900">
                    Rs. {row.totalLakhs.toFixed(2)}
                  </td>
                </tr>
              ))}
              {/* Total Row */}
              <tr className="bg-slate-100 font-extrabold text-sm border-t-2 border-slate-300">
                <td colSpan={2} className="p-3.5 border-r border-slate-200 text-right text-slate-900 font-sans uppercase">
                  Total Estimated Project Cost
                </td>
                <td className="p-3.5 border-r border-slate-200 text-right text-purple-800">
                  Rs. 13.50
                </td>
                <td className="p-3.5 border-r border-slate-200 text-right text-amber-800">
                  Rs. 1.50
                </td>
                <td className="p-3.5 text-right text-emerald-700">
                  Rs. 15.00
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Competitive and Technical Advantage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Competitive Advantage */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Award className="w-5 h-5 text-amber-600" />
            Competitive & Technical Advantage
          </h3>
          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">10× More Affordable:</strong> Approx ₹1.5 Lakh compared to ₹15 Lakh conventional automation, achieved by retrofitting existing machines instead of replacing them.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">Cooperative & Rural Bank Distribution:</strong> Established adoption channel via banking partners rather than relying solely on direct sales.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">Government Initiative Alignment:</strong> SIDBI, PM-KUSUM, CGTMSE, and DPDP Act compliance reduces adoption barriers.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">50–150 Basis Point Interest Reduction:</strong> Verified operational shop-floor data enables risk-based lending.
              </span>
            </li>
          </ul>
        </div>

        {/* Social and Environmental Impact */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <Leaf className="w-5 h-5 text-emerald-600" />
            Social & Environmental Impact
          </h3>
          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">Social Impact:</strong> Brings industrial-grade worker safety within reach of India's smallest MSME workshops.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <TrendingUp className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">Business Impact:</strong> Releases locked GST working capital in days instead of months; cuts export rejections from 7% to under 1%.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Leaf className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">Environmental Impact:</strong> Extends EV battery lifespan and cuts premature battery waste.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900">Financial Impact:</strong> Unlocks lower-interest credit through verified, bank-ready operational data.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
