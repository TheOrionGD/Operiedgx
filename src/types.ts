export type ModuleType =
  | 'overview'
  | 'ecovest'
  | 'supplyagent'
  | 'voltsentry'
  | 'cobotsight'
  | 'bank_credit'
  | 'budget_feasibility';

export interface MSMEProfile {
  id: string;
  name: string;
  ownerName: string;
  ideaRefNo: string;
  sector: string;
  location: string;
  bankName: string;
  accountAggregatorId: string;
  machineCount: number;
  evFleetCount: number;
  esgScore: number; // 0 - 100
  baseInterestRate: number; // e.g. 9.5%
  discountedInterestRate: number; // e.g. 8.20% (130 bps discount)
  gstLockedCapital: number; // in INR
  gstRecoveredCapital: number; // in INR
  exportDefectRate: number; // e.g. 0.4%
  retrofitCost: number; // ₹1,50,000 vs ₹15,00,000 traditional
}

export interface IoTGatewayTelemetry {
  gatewayId: string;
  hardwareModel: string; // ESP32 - Edge AI Controller
  ipRating: string; // IP65
  status: 'ONLINE' | 'WARNING' | 'OFFLINE';
  firmware: string;
  voltage: number; // V
  currentShunt: number; // A
  powerKw: number; // kW
  temperature: number; // °C
  vibrationHz: number; // Hz
  canBusHealth: 'HEALTHY' | 'DEGRADED' | 'NO_CAN';
  ultrasonicDistanceCm: number;
  lastSyncTimestamp: string;
}

export interface GSTSupplier {
  id: string;
  name: string;
  gstin: string;
  invoiceNo: string;
  invoiceDate: string;
  amountInr: number;
  daysDelayed: number;
  status: 'PENDING_GSTR1' | 'CHASED_WHATSAPP' | 'SUPPLIER_REPLIED' | 'CREDIT_RELEASED';
  phone: string;
  language: 'Tamil' | 'Hindi' | 'English' | 'Kannada' | 'Telugu';
  conversation: Array<{
    sender: 'AGENT' | 'SUPPLIER' | 'SYSTEM';
    message: string;
    time: string;
  }>;
}

export interface EVBatteryVehicle {
  id: string;
  vehicleNo: string;
  vehicleType: 'EV Loader (Non-CAN)' | 'E-Rickshaw' | 'Light Commercial Van';
  retrofitKitNo: string;
  batteryType: string; // LFP / NMC
  stateOfHealth: number; // SoH %
  stateOfCharge: number; // SoC %
  chargeCycles: number;
  cellTempMax: number; // °C
  shuntCurrentMax: number; // A
  bankCertificateGenerated: boolean;
  certificateRef: string;
  refinanceStatus: 'ELIGIBLE' | 'REFINANCED' | 'UNDER_REVIEW';
}

export interface SafetyZoneEvent {
  id: string;
  timestamp: string;
  machineName: string;
  workerDistanceMeters: number;
  zoneSeverity: 'GREEN' | 'YELLOW_WARNING' | 'RED_HALT';
  eStopTriggered: boolean;
  dustFilterApplied: boolean;
  defectPrevented: string;
}

export interface ESGMetricBreakdown {
  environmental: {
    score: number;
    solarEnergySharePercent: number;
    kwhPerUnitProduced: number;
    carbonSavingsTons: number;
  };
  social: {
    score: number;
    zeroIncidentDays: number;
    workerSafetyZoneCompliance: number;
    airDustFilterStatus: string;
  };
  governance: {
    score: number;
    gstFilingPunctuality: number;
    rbiAggregatorSyncStatus: string;
    dpdpActCompliance: string;
  };
}
