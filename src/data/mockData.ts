import { MSMEProfile, IoTGatewayTelemetry, GSTSupplier, EVBatteryVehicle, ESGMetricBreakdown } from '../types';

export const DEFAULT_MSME_PROFILES: MSMEProfile[] = [
  {
    id: 'msme-001',
    name: 'Sri Laxmi Precision Engineering Works',
    ownerName: 'Godfrey T R - Operiedgx',
    ideaRefNo: '26INC06TN031741 (MSME Hackathon 6.0)',
    sector: 'Auto Components & Metal Fabrication',
    location: 'Coimbatore Industrial Estate, Tamil Nadu',
    bankName: 'Canara Bank / SIDBI MSME Branch',
    accountAggregatorId: 'srilaxmi@onemoney',
    machineCount: 14,
    evFleetCount: 6,
    esgScore: 84,
    baseInterestRate: 9.5,
    discountedInterestRate: 8.2, // 130 bps rebate
    gstLockedCapital: 680000, // ₹6.80 Lakhs
    gstRecoveredCapital: 485000, // ₹4.85 Lakhs
    exportDefectRate: 0.4, // Down from 7.0%
    retrofitCost: 148000,
  },
  {
    id: 'msme-002',
    name: 'Kaveri Green EV Logistics & Cargo',
    ownerName: 'K. Venkatesh',
    ideaRefNo: 'OPX-FLEET-TN88',
    sector: 'Last-Mile EV Freight & Loader Fleet',
    location: 'Hosur Industrial Hub, Tamil Nadu',
    bankName: 'NABARD Rural & Co-operative Bank',
    accountAggregatorId: 'kaveri_ev@finvu',
    machineCount: 2,
    evFleetCount: 18,
    esgScore: 89,
    baseInterestRate: 10.2,
    discountedInterestRate: 8.7, // 150 bps rebate
    gstLockedCapital: 310000,
    gstRecoveredCapital: 290000,
    exportDefectRate: 0.1,
    retrofitCost: 142000,
  }
];

export const INITIAL_IOT_GATEWAY: IoTGatewayTelemetry = {
  gatewayId: 'OPX-2505001',
  hardwareModel: 'Operiedgx ESP32 Edge-AI IIoT Controller',
  ipRating: 'IP65 Rugged Industrial Enclosure',
  status: 'ONLINE',
  firmware: 'v2.4.1-EdgeAI-ESP32CAN',
  voltage: 415.2, // V (3-Phase)
  currentShunt: 42.8, // A
  powerKw: 17.8, // kW
  temperature: 46.5, // °C
  vibrationHz: 12.4, // Hz
  canBusHealth: 'HEALTHY',
  ultrasonicDistanceCm: 185, // 1.85m distance
  lastSyncTimestamp: new Date().toLocaleTimeString(),
};

export const INITIAL_GST_SUPPLIERS: GSTSupplier[] = [
  {
    id: 'sup-101',
    name: 'Vanguard Steel Processing Corp',
    gstin: '33AABCV1234F1ZM',
    invoiceNo: 'INV-2026-8812',
    invoiceDate: '2026-06-15',
    amountInr: 245000,
    daysDelayed: 38,
    status: 'PENDING_GSTR1',
    phone: '+91 98421 88210',
    language: 'Tamil',
    conversation: [
      {
        sender: 'SYSTEM',
        message: 'Invoice INV-2026-8812 flagged: GSTR-1 not filed by supplier. ₹44,100 ITC credit locked.',
        time: 'Yesterday 10:00 AM',
      }
    ]
  },
  {
    id: 'sup-102',
    name: 'Precision Castings & Tooling Ltd',
    gstin: '33AABCP5678G2ZK',
    invoiceNo: 'INV-2026-9041',
    invoiceDate: '2026-06-20',
    amountInr: 180000,
    daysDelayed: 24,
    status: 'CHASED_WHATSAPP',
    phone: '+91 94432 11099',
    language: 'Hindi',
    conversation: [
      {
        sender: 'AGENT',
        message: 'Operiedgx SupplyAgent: Namaste! Invoice INV-2026-9041 (₹1,80,000) GSTR-1 filing is pending. Kindly upload to GST portal.',
        time: 'Today 09:15 AM',
      },
      {
        sender: 'SUPPLIER',
        message: 'Will process GSTR-1 uploading by 4 PM today.',
        time: 'Today 09:42 AM',
      }
    ]
  },
  {
    id: 'sup-103',
    name: 'Apex Fasteners & Hardware Pvt Ltd',
    gstin: '33AAACF9910H1ZY',
    invoiceNo: 'INV-2026-7731',
    invoiceDate: '2026-05-30',
    amountInr: 260000,
    daysDelayed: 52,
    status: 'CREDIT_RELEASED',
    phone: '+91 97890 44321',
    language: 'English',
    conversation: [
      {
        sender: 'AGENT',
        message: 'Reminder: Invoice INV-2026-7731 GSTR-1 filed successfully. ₹46,800 ITC released to electronic credit ledger.',
        time: '2 days ago',
      },
      {
        sender: 'SYSTEM',
        message: 'GST Working Capital Unlocked & Sync with Bank Credit Model Completed.',
        time: '2 days ago',
      }
    ]
  }
];

export const INITIAL_EV_FLEET: EVBatteryVehicle[] = [
  {
    id: 'ev-01',
    vehicleNo: 'TN 37 EV 1042',
    vehicleType: 'EV Loader (Non-CAN)',
    retrofitKitNo: 'OPX-KIT-SH201',
    batteryType: 'LFP 72V 150Ah',
    stateOfHealth: 94.2,
    stateOfCharge: 88,
    chargeCycles: 412,
    cellTempMax: 34.1,
    shuntCurrentMax: 68.4,
    bankCertificateGenerated: true,
    certificateRef: 'RBI-AA-CERT-VOLTSENTRY-2026-0041',
    refinanceStatus: 'REFINANCED',
  },
  {
    id: 'ev-02',
    vehicleNo: 'TN 37 EV 2099',
    vehicleType: 'E-Rickshaw',
    retrofitKitNo: 'OPX-KIT-SH202',
    batteryType: 'LFP 48V 120Ah',
    stateOfHealth: 91.8,
    stateOfCharge: 64,
    chargeCycles: 580,
    cellTempMax: 37.8,
    shuntCurrentMax: 54.2,
    bankCertificateGenerated: true,
    certificateRef: 'RBI-AA-CERT-VOLTSENTRY-2026-0042',
    refinanceStatus: 'ELIGIBLE',
  },
  {
    id: 'ev-03',
    vehicleNo: 'TN 38 EV 3105',
    vehicleType: 'Light Commercial Van',
    retrofitKitNo: 'OPX-KIT-OBD303',
    batteryType: 'NMC 96V 200Ah',
    stateOfHealth: 88.5,
    stateOfCharge: 42,
    chargeCycles: 710,
    cellTempMax: 41.2,
    shuntCurrentMax: 110.0,
    bankCertificateGenerated: false,
    certificateRef: 'PENDING_VERIFICATION',
    refinanceStatus: 'UNDER_REVIEW',
  }
];

export const INITIAL_ESG_BREAKDOWN: ESGMetricBreakdown = {
  environmental: {
    score: 86,
    solarEnergySharePercent: 38.5,
    kwhPerUnitProduced: 1.42,
    carbonSavingsTons: 14.8,
  },
  social: {
    score: 82,
    zeroIncidentDays: 142,
    workerSafetyZoneCompliance: 99.4,
    airDustFilterStatus: 'ACTIVE_OPTICAL_COMPENSATED',
  },
  governance: {
    score: 85,
    gstFilingPunctuality: 96.2,
    rbiAggregatorSyncStatus: 'LIVE_CONNECTED',
    dpdpActCompliance: 'VERIFIED_ENCRYPTED',
  }
};

export const BUDGET_BREAKDOWN_SLIDE_DATA = [
  {
    itemNo: 1,
    particulars: 'Technology related Expenditure towards machine usage charges, Electricity, Procurement of raw material, major components, testing/Calibration charges',
    goiAssistanceLakhs: 9.00,
    incubateeShareLakhs: 1.00,
    totalLakhs: 10.00,
  },
  {
    itemNo: 2,
    particulars: 'Charges for mentor/handholding supporting team',
    goiAssistanceLakhs: 2.70,
    incubateeShareLakhs: 0.30,
    totalLakhs: 3.00,
  },
  {
    itemNo: 3,
    particulars: 'Travelling Expenses or any other item not covered as above required for idea development',
    goiAssistanceLakhs: 1.80,
    incubateeShareLakhs: 0.20,
    totalLakhs: 2.00,
  },
];
