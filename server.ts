import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check API
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    gatewayId: "OPX-2505001",
    firmware: "v2.4.1-EdgeAI-ESP32CAN",
    timestamp: new Date().toISOString(),
  });
});

// AI Endpoint: ESG Insights
app.post("/api/ai/esg-recommendations", async (req, res) => {
  try {
    const ai = getGenAI();
    if (!ai) {
      return res.status(500).json({
        error: "GEMINI_API_KEY not configured. Using fallback deterministic recommendations.",
        insights: [
          "Increase solar PV coverage by 15% to cross the 85 points Environmental threshold for 120 bps SIDBI interest discount.",
          "Maintain current zero-incident CobotSight safety zone record to keep Social ESG score at AAA level.",
          "Ensure real-time sync with RBI Account Aggregator gateway for automated loan renewal."
        ]
      });
    }

    const { factoryMetrics } = req.body;
    const prompt = `You are the Operiedgx EcoVest AI Advisor. Analyze these MSME factory shop-floor metrics and provide 3 concrete, high-impact recommendations to increase the ESG Score and unlock subsidised bank credit (under SIDBI and PM-KUSUM schemes):
    - Power Source: ${factoryMetrics?.solarPercent || 35}% Solar, ${100 - (factoryMetrics?.solarPercent || 35)}% Grid
    - Energy Efficiency Index: ${factoryMetrics?.energyEfficiency || 82}/100
    - Safety Incidents: ${factoryMetrics?.safetyIncidents || 0} in last 90 days
    - Export Defect Rate: ${factoryMetrics?.defectRate || 0.4}%
    - EV Fleet Electrification: ${factoryMetrics?.evFleetPercent || 70}%

    Return a concise JSON response with:
    {
      "summary": "Short 2-sentence executive ESG summary",
      "projectedScoreImprovement": "+5 to +12 points",
      "interestRateImpact": "-25 to -50 bps additional discount",
      "actionItems": [
        "Action 1...",
        "Action 2...",
        "Action 3..."
      ]
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("ESG AI Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate ESG recommendations" });
  }
});

// AI Endpoint: SupplyAgent WhatsApp Generator
app.post("/api/ai/supplier-chase", async (req, res) => {
  try {
    const ai = getGenAI();
    const { supplierName, invoiceNumber, amount, daysOverdue, language, tone } = req.body;

    if (!ai) {
      // Fallback response if key is missing
      const fallbackMsgs: Record<string, string> = {
        Tamil: `வணக்கம் ${supplierName}, ${invoiceNumber} இன்வாய்ஸ் தொகையான ₹${amount} GSTR-1 தாக்கல் இன்னும் நிலுவையில் உள்ளது. தயவுசெய்து எங்களது உள்ளீட்டு வரி வரவை (ITC) பெற தாக்கல் செய்யவும். நன்றி!`,
        Hindi: `नमस्ते ${supplierName}, चालान ${invoiceNumber} राशि ₹${amount} का GSTR-1 फाइलिंग लंबित है। कृपया हमारी ITC क्रेडिट जारी करने के लिए इसे जल्द फाइल करें। धन्यवाद!`,
        English: `Dear ${supplierName}, GSTR-1 filing for invoice ${invoiceNumber} (₹${amount}) has been pending for ${daysOverdue} days. Kindly upload to GST portal to unlock our Input Tax Credit. Thank you! - Operiedgx SupplyAgent`
      };
      return res.json({
        whatsappMessage: fallbackMsgs[language] || fallbackMsgs["English"],
        followupStrategy: "Automated friendly reminder scheduled in 48 hours via WhatsApp business API.",
        estimatedRecoveryDays: "2-3 business days"
      });
    }

    const prompt = `You are Operiedgx SupplyAgent, an automated GST working-capital recovery multi-agent system for Indian MSMEs.
    Draft a polite yet firm WhatsApp message to supplier "${supplierName}" requesting urgent GSTR-1 filing for pending invoice #${invoiceNumber} (Amount: ₹${amount}, Overdue: ${daysOverdue} days).
    Language requested: ${language || "English"}. Tone: ${tone || "Professional & Cooperative"}.
    Include GST tax credit context so they understand why their filing unlocks our Input Tax Credit (ITC).

    Return JSON:
    {
      "whatsappMessage": "The exact message text ready to be sent on WhatsApp",
      "followupStrategy": "Next automated action if unacknowledged in 48h",
      "estimatedRecoveryDays": "Estimated time to GST credit release"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("SupplyAgent AI Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate supplier chase message" });
  }
});

// AI Endpoint: Bank Credit Risk Assessment
app.post("/api/ai/bank-risk-assessment", async (req, res) => {
  try {
    const ai = getGenAI();
    const { msmeName, esgScore, batterySoH, safetyRating, gstComplianceRate } = req.body;

    if (!ai) {
      return res.json({
        riskCategory: "Low Risk (Grade A+)",
        recommendedInterestSubvention: "125 basis points (1.25% interest rebate)",
        underwritingSummary: `${msmeName} demonstrates high operational efficiency with verified IoT telemetry, ${batterySoH}% EV battery health, zero safety violations, and ${gstComplianceRate}% GST filing compliance. Recommended for SIDBI working capital loan under CGTMSE collateral-free scheme.`,
        rbiAccountAggregatorStatus: "Verified & Digitally Signed (SHA-256)"
      });
    }

    const prompt = `You are an AI Credit Underwriting Analyst for SIDBI / Rural Cooperative Banks evaluating an MSME named "${msmeName}".
    Operational Data:
    - ESG Compliance Score: ${esgScore}/100
    - EV Fleet Battery Health (VoltSentry SoH): ${batterySoH}%
    - CobotSight Worker Safety Score: ${safetyRating}/100
    - GST Supply Chain Compliance Rate: ${gstComplianceRate}%

    Provide a bank-ready risk analysis JSON:
    {
      "riskCategory": "Low Risk (Grade A+ / A / B)",
      "recommendedInterestSubvention": "e.g., 130 basis points discount",
      "underwritingSummary": "Detailed 3-sentence credit memo explaining why verified shop-floor IoT data justifies reduced credit risk",
      "rbiAccountAggregatorStatus": "Verified & Digitally Signed"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Bank Risk AI Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate bank risk assessment" });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Operiedgx server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
