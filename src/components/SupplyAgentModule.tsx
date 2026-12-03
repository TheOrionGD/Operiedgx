import React, { useState } from 'react';
import { MSMEProfile, GSTSupplier } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquareCode,
  Send,
  Sparkles,
  CheckCheck,
  Building2,
  Clock,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  Bot,
  UserCheck,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SupplyAgentProps {
  msme: MSMEProfile;
  suppliers: GSTSupplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<GSTSupplier[]>>;
}

export const SupplyAgentModule: React.FC<SupplyAgentProps> = ({
  msme,
  suppliers,
  setSuppliers,
}) => {
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>(suppliers[0]?.id || '');
  const [customMsg, setCustomMsg] = useState<string>('');
  const [loadingAgent, setLoadingAgent] = useState<boolean>(false);

  const activeSupplier = suppliers.find((s) => s.id === selectedSupplierId) || suppliers[0];

  const handleSimulateAgentChaser = async () => {
    if (!activeSupplier) return;
    setLoadingAgent(true);

    try {
      const res = await fetch('/api/ai/gst-chaser-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supplierName: activeSupplier.supplierName,
          gstin: activeSupplier.gstin,
          pendingItcAmount: activeSupplier.pendingItcAmount,
          invoiceNo: activeSupplier.invoiceNo,
          preferredLanguage: activeSupplier.preferredLanguage,
        }),
      });
      const data = await res.json();

      setSuppliers((prev) =>
        prev.map((sup) => {
          if (sup.id === activeSupplier.id) {
            return {
              ...sup,
              gstStatus: 'FILED',
              chatHistory: [
                ...sup.chatHistory,
                {
                  sender: 'agent',
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  text: data.chaserMessage || `வணக்கம்! ${sup.invoiceNo} இன்வாய்ஸிற்கான GSTR-1 தாக்கல் செய்துவிட்டீர்களா? GST ITC பெற உதவியாக இருக்கும்.`,
                  translatedText: `Hello! Have you filed GSTR-1 for Invoice ${sup.invoiceNo}? Needed for GST Input Tax Credit sync.`,
                },
                {
                  sender: 'supplier',
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  text: data.simulatedSupplierResponse || `ஆம், இப்போதுதான் GST போர்ட்டலில் தாக்கல் செய்தேன்! Ref: ACK99281.`,
                  translatedText: `Yes, I just filed it on the GST portal! Ref ACK99281.`,
                },
              ],
            };
          }
          return sup;
        })
      );
      confetti({ particleCount: 40, spread: 60 });
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAgent(false);
    }
  };

  const handleSendCustomMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customMsg.trim() || !activeSupplier) return;

    setSuppliers((prev) =>
      prev.map((sup) => {
        if (sup.id === activeSupplier.id) {
          return {
            ...sup,
            chatHistory: [
              ...sup.chatHistory,
              {
                sender: 'agent',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                text: customMsg,
              },
            ],
          };
        }
        return sup;
      })
    );
    setCustomMsg('');
  };

  const totalPendingItc = suppliers.reduce((acc, s) => acc + (s.gstStatus === 'PENDING' ? s.pendingItcAmount : 0), 0);
  const totalRecoveredItc = suppliers.reduce((acc, s) => acc + (s.gstStatus === 'FILED' ? s.pendingItcAmount : 0), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      {/* Title Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-sky-900 to-slate-900 text-white p-6 rounded-3xl border border-sky-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-300 border border-sky-400/30 flex items-center justify-center shrink-0">
            <MessageSquareCode className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">SupplyAgent — Regional WhatsApp Multi-Agent GST Chaser</h2>
              <span className="bg-sky-500/20 text-sky-300 text-xs font-mono px-2.5 py-0.5 rounded-full border border-sky-500/30 font-bold">
                Tamil, Hindi & Regional AI
              </span>
            </div>
            <p className="text-xs sm:text-sm text-sky-100/90 mt-1">
              Engages tier-2 suppliers via regional WhatsApp messages to eliminate GST ITC filing delays and release trapped working capital.
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 text-xs font-mono flex items-center gap-4 shrink-0">
          <div>
            <span className="text-sky-200 text-[10px] block">RECOVERED GST CAPITAL</span>
            <span className="text-emerald-300 font-bold text-sm">₹{totalRecoveredItc.toLocaleString('en-IN')}</span>
          </div>
          <div className="h-6 w-px bg-white/20" />
          <div>
            <span className="text-sky-200 text-[10px] block">PENDING CHASER</span>
            <span className="text-amber-300 font-bold text-sm">₹{totalPendingItc.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Supplier List & Live WhatsApp Chaser View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Supplier List Cards */}
        <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-sky-600" />
              Tier-2 Supplier Ledger
            </h3>
            <span className="text-xs font-mono font-bold text-slate-500">{suppliers.length} Vendors</span>
          </div>

          <div className="space-y-2.5">
            {suppliers.map((sup) => {
              const isSelected = sup.id === selectedSupplierId;
              return (
                <motion.div
                  key={sup.id}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => setSelectedSupplierId(sup.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-sky-50/80 border-sky-400 shadow-sm ring-1 ring-sky-300'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-900">{sup.supplierName}</span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        sup.gstStatus === 'FILED'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {sup.gstStatus === 'FILED' ? 'GSTR-1 FILED' : 'ITC PENDING'}
                    </span>
                  </div>

                  <div className="mt-2 text-[11px] text-slate-600 space-y-0.5 font-mono">
                    <div>GSTIN: <span className="text-slate-900">{sup.gstin}</span></div>
                    <div>Inv #{sup.invoiceNo} • GST Capital: <strong className="text-emerald-700">₹{sup.pendingItcAmount.toLocaleString('en-IN')}</strong></div>
                    <div>Language: <span className="text-sky-700 font-bold">{sup.preferredLanguage}</span></div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live WhatsApp Interactive Simulator */}
        <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            {/* WhatsApp Header Bar */}
            <div className="bg-emerald-800 text-white p-3.5 rounded-xl flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm text-white">
                  {activeSupplier?.supplierName.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-xs flex items-center gap-1.5">
                    {activeSupplier?.supplierName}
                    <span className="text-[10px] bg-emerald-700 px-2 py-0.2 rounded font-mono font-normal">
                      {activeSupplier?.phoneNo}
                    </span>
                  </div>
                  <div className="text-[10px] text-emerald-200 flex items-center gap-1">
                    <Bot className="w-3 h-3 text-emerald-300" />
                    Operiedgx Regional Multi-Agent active ({activeSupplier?.preferredLanguage})
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSimulateAgentChaser}
                disabled={loadingAgent}
                className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-lg transition-all shadow-sm flex items-center gap-1.5 disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 ${loadingAgent ? 'animate-spin' : ''}`} />
                <span>{loadingAgent ? 'Chasing...' : 'Simulate AI WhatsApp Chaser'}</span>
              </motion.button>
            </div>

            {/* WhatsApp Messages Feed */}
            <div className="bg-[#F0F2F5] p-4 rounded-xl border border-slate-200 mt-3 min-h-[280px] max-h-[360px] overflow-y-auto space-y-3 font-sans">
              <AnimatePresence>
                {activeSupplier?.chatHistory.map((msg, idx) => {
                  const isAgent = msg.sender === 'agent';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${isAgent ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-2xl text-xs space-y-1 shadow-sm ${
                          isAgent
                            ? 'bg-[#DCF8C6] text-slate-900 rounded-tr-none'
                            : 'bg-white text-slate-900 rounded-tl-none border border-slate-200'
                        }`}
                      >
                        <p className="leading-snug">{msg.text}</p>
                        {msg.translatedText && (
                          <p className="text-[10px] text-slate-500 italic border-t border-black/10 pt-1 mt-1">
                            Translation: {msg.translatedText}
                          </p>
                        )}
                        <div className="text-[9px] text-slate-400 text-right flex items-center justify-end gap-1 font-mono">
                          <span>{msg.timestamp}</span>
                          {isAgent && <CheckCheck className="w-3 h-3 text-sky-600" />}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Send Custom Message Form */}
          <form onSubmit={handleSendCustomMessage} className="flex gap-2">
            <input
              type="text"
              placeholder={`Send message in ${activeSupplier?.preferredLanguage}...`}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </motion.button>
          </form>
        </div>
      </div>
    </motion.div>
  );
};
