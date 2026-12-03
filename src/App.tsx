/**
 * Operiedgx — Unified Multi-Agent and Edge IoT Platform
 * MSME Idea Hackathon 6.0 Presentation Prototype
 * Idea Reference No: 26INC06TN031741
 * Ministry of MSME, Govt. of India | KR-SIIF
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ModuleType,
  MSMEProfile,
  IoTGatewayTelemetry,
  GSTSupplier,
  EVBatteryVehicle,
  ESGMetricBreakdown
} from './types';
import {
  DEFAULT_MSME_PROFILES,
  INITIAL_IOT_GATEWAY,
  INITIAL_GST_SUPPLIERS,
  INITIAL_EV_FLEET,
  INITIAL_ESG_BREAKDOWN
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { OverviewModule } from './components/OverviewModule';
import { EcoVestModule } from './components/EcoVestModule';
import { SupplyAgentModule } from './components/SupplyAgentModule';
import { VoltSentryModule } from './components/VoltSentryModule';
import { CobotSightModule } from './components/CobotSightModule';
import { BankCreditModule } from './components/BankCreditModule';
import { BudgetFeasibilityModule } from './components/BudgetFeasibilityModule';
import { BankReportModal } from './components/BankReportModal';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('overview');
  const [msmeList] = useState<MSMEProfile[]>(DEFAULT_MSME_PROFILES);
  const [selectedMsme, setSelectedMsme] = useState<MSMEProfile>(DEFAULT_MSME_PROFILES[0]);
  const [telemetry, setTelemetry] = useState<IoTGatewayTelemetry>(INITIAL_IOT_GATEWAY);
  const [iotConnected, setIotConnected] = useState<boolean>(true);
  const [suppliers, setSuppliers] = useState<GSTSupplier[]>(INITIAL_GST_SUPPLIERS);
  const [evFleet, setEvFleet] = useState<EVBatteryVehicle[]>(INITIAL_EV_FLEET);
  const [esgBreakdown] = useState<ESGMetricBreakdown>(INITIAL_ESG_BREAKDOWN);
  const [bankReportModalOpen, setBankReportModalOpen] = useState<boolean>(false);

  // Live IoT Gateway Telemetry Simulator Loop
  useEffect(() => {
    if (!iotConnected) return;

    const interval = setInterval(() => {
      setTelemetry((prev) => {
        const jitterVoltage = Number((415.0 + (Math.random() * 2.0 - 1.0)).toFixed(1));
        const jitterCurrent = Number((42.5 + (Math.random() * 1.5 - 0.75)).toFixed(1));
        const jitterTemp = Number((46.0 + (Math.random() * 0.8 - 0.4)).toFixed(1));
        const jitterVib = Number((12.2 + (Math.random() * 0.6 - 0.3)).toFixed(1));
        const jitterPower = Number(((jitterVoltage * jitterCurrent * 1.732 * 0.95) / 1000).toFixed(1));

        return {
          ...prev,
          voltage: jitterVoltage,
          currentShunt: jitterCurrent,
          powerKw: jitterPower,
          temperature: jitterTemp,
          vibrationHz: jitterVib,
          lastSyncTimestamp: new Date().toLocaleTimeString(),
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [iotConnected]);

  const toggleIotConnection = () => {
    setIotConnected((prev) => !prev);
  };

  return (
    <div id="operiedgx-app" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-cyan-500 selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        selectedMsme={selectedMsme}
        setSelectedMsme={setSelectedMsme}
        msmeList={msmeList}
        iotConnected={iotConnected}
        toggleIotConnection={toggleIotConnection}
        openBankReportModal={() => setBankReportModalOpen(true)}
      />

      {/* Main View Area with Framer Motion Route Animations */}
      <main id="operiedgx-main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {activeModule === 'overview' && (
              <OverviewModule
                msme={selectedMsme}
                telemetry={telemetry}
                setActiveModule={setActiveModule}
                openBankReportModal={() => setBankReportModalOpen(true)}
              />
            )}

            {activeModule === 'ecovest' && (
              <EcoVestModule
                msme={selectedMsme}
                esgBreakdown={esgBreakdown}
                openBankReportModal={() => setBankReportModalOpen(true)}
              />
            )}

            {activeModule === 'supplyagent' && (
              <SupplyAgentModule
                msme={selectedMsme}
                suppliers={suppliers}
                setSuppliers={setSuppliers}
              />
            )}

            {activeModule === 'voltsentry' && (
              <VoltSentryModule
                msme={selectedMsme}
                evFleet={evFleet}
                setEvFleet={setEvFleet}
                openBankReportModal={() => setBankReportModalOpen(true)}
              />
            )}

            {activeModule === 'cobotsight' && (
              <CobotSightModule msme={selectedMsme} />
            )}

            {activeModule === 'bank_credit' && (
              <BankCreditModule
                msme={selectedMsme}
                esgBreakdown={esgBreakdown}
                openBankReportModal={() => setBankReportModalOpen(true)}
              />
            )}

            {activeModule === 'budget_feasibility' && (
              <BudgetFeasibilityModule />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer id="operiedgx-footer" className="bg-white border-t border-slate-200 py-4 text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-slate-900">OPERIEDGX</span>
            <span>— Unified Multi-Agent & Edge IoT Platform</span>
          </div>
          <div className="font-mono text-slate-500 text-[11px]">
            Idea Ref No: 26INC06TN031741 | MSME Idea Hackathon 6.0 | Ministry of MSME, Govt. of India
          </div>
        </div>
      </footer>

      {/* Downloadable / Printable RBI AA Bank Compliance Modal */}
      <BankReportModal
        isOpen={bankReportModalOpen}
        onClose={() => setBankReportModalOpen(false)}
        msme={selectedMsme}
        esgBreakdown={esgBreakdown}
        telemetry={telemetry}
      />
    </div>
  );
}
