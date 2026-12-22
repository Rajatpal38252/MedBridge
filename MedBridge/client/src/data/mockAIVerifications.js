// Mock AI verification results
export const mockAIVerifications = [
  {
    id: 1,
    medicineId: 1,
    medicineName: "Paracetamol 500mg",
    category: "Tablet",
    expiryDate: "2026-12-20",
    batchNumber: "PARA500-2024-001",
    donorName: "Raj Kumar",
    uploadedAt: "2026-08-29T10:30:00",
    imageUrl: "https://via.placeholder.com/200?text=Paracetamol",
    aiAnalysis: {
      expiryStatus: {
        status: "Safe",
        details: "Expiry date is 116 days away",
        severity: "safe",
      },
      packagingCondition: {
        status: "Good",
        details: "No visible damage or contamination",
        severity: "safe",
      },
      sealStatus: {
        status: "Intact",
        details: "Seal is properly sealed and authentic",
        severity: "safe",
      },
      ocrTextMatch: {
        status: "Match",
        details: "Medicine name, batch, and expiry date match uploaded data",
        severity: "safe",
      },
      confidenceScore: 97,
      overallRecommendation: "Approved for NGO Verification",
      explanation:
        "The medicine packaging appears to be in excellent condition with no signs of damage, leakage, or contamination. The expiry date is well within acceptable range. OCR analysis confirms all printed information matches the uploaded details. Batch number is authentic and traceable.",
      reasoning: [
        "✓ Clear expiry date visible",
        "✓ No damage to packaging",
        "✓ Proper seal intact",
        "✓ OCR verification passed",
        "✓ Authentic batch number",
      ],
    },
    verificationStatus: "ai-pending",
    timeline: [
      { stage: "Uploaded", completed: true, timestamp: "2026-08-29T10:30:00" },
      { stage: "AI Checked", completed: true, timestamp: "2026-08-29T10:35:00" },
      { stage: "NGO Review", completed: false, timestamp: null },
      { stage: "Approved", completed: false, timestamp: null },
      {
        stage: "Ready for Distribution",
        completed: false,
        timestamp: null,
      },
    ],
  },
  {
    id: 2,
    medicineId: 2,
    medicineName: "Amoxicillin 250mg",
    category: "Capsule",
    expiryDate: "2026-09-15",
    batchNumber: "AMOX250-2024-045",
    donorName: "Priya Singh",
    uploadedAt: "2026-08-29T09:15:00",
    imageUrl: "https://via.placeholder.com/200?text=Amoxicillin",
    aiAnalysis: {
      expiryStatus: {
        status: "Needs Review",
        details: "Expiry date is 16 days away",
        severity: "warning",
      },
      packagingCondition: {
        status: "Good",
        details: "Minor wear on edges, no contamination",
        severity: "safe",
      },
      sealStatus: {
        status: "Partial Seal",
        details: "Seal shows minor wear but is intact",
        severity: "warning",
      },
      ocrTextMatch: {
        status: "Match",
        details: "All text information matches perfectly",
        severity: "safe",
      },
      confidenceScore: 84,
      overallRecommendation: "Approved with NGO Review Required",
      explanation:
        "The medicine has a relatively short shelf life remaining (16 days). While the packaging is in good condition and OCR verification passed, the seal shows minor wear. This medicine requires NGO verification to ensure it meets their specific distribution requirements.",
      reasoning: [
        "✓ Text matches uploaded data",
        "✓ No contamination detected",
        "⚠ Short shelf life remaining",
        "⚠ Minor seal wear observed",
      ],
    },
    verificationStatus: "ai-pending",
    timeline: [
      { stage: "Uploaded", completed: true, timestamp: "2026-08-29T09:15:00" },
      { stage: "AI Checked", completed: true, timestamp: "2026-08-29T09:20:00" },
      { stage: "NGO Review", completed: false, timestamp: null },
      { stage: "Approved", completed: false, timestamp: null },
      {
        stage: "Ready for Distribution",
        completed: false,
        timestamp: null,
      },
    ],
  },
  {
    id: 3,
    medicineId: 3,
    medicineName: "Cough Syrup 100ml",
    category: "Syrup",
    expiryDate: "2026-08-20",
    batchNumber: "COUGH100-2024-012",
    donorName: "David Chen",
    uploadedAt: "2026-08-28T14:45:00",
    imageUrl: "https://via.placeholder.com/200?text=CoughSyrup",
    aiAnalysis: {
      expiryStatus: {
        status: "Expired",
        details: "Expiry date has passed (10 days ago)",
        severity: "danger",
      },
      packagingCondition: {
        status: "Damaged",
        details: "Visible cracks and potential leakage",
        severity: "danger",
      },
      sealStatus: {
        status: "Broken",
        details: "Seal is compromised, risk of contamination",
        severity: "danger",
      },
      ocrTextMatch: {
        status: "Mismatch",
        details: "Batch number does not match database",
        severity: "danger",
      },
      confidenceScore: 15,
      overallRecommendation: "REJECTED - DO NOT DISTRIBUTE",
      explanation:
        "This medicine has expired and shows signs of significant damage. The packaging has visible cracks which could indicate leakage and contamination. The seal is compromised, and OCR analysis revealed batch number inconsistencies. This medicine poses a health risk and must not be distributed under any circumstances.",
      reasoning: [
        "✗ Medicine has expired",
        "✗ Packaging damaged",
        "✗ Seal broken",
        "✗ Batch number mismatch",
      ],
    },
    verificationStatus: "ai-rejected",
    timeline: [
      { stage: "Uploaded", completed: true, timestamp: "2026-08-28T14:45:00" },
      { stage: "AI Checked", completed: true, timestamp: "2026-08-28T14:50:00" },
      { stage: "NGO Review", completed: false, timestamp: null },
      { stage: "Approved", completed: false, timestamp: null },
      {
        stage: "Ready for Distribution",
        completed: false,
        timestamp: null,
      },
    ],
  },
];

export const mockCurrentAIVerification = mockAIVerifications[0];
