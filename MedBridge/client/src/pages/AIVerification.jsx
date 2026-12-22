import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../Layouts/DashboardLayout";
import AIStatusCard from "../components/AIVerification/AIStatusCard";
import VerificationTimeline from "../components/AIVerification/VerificationTimeline";
import ConfidenceMeter from "../components/AIVerification/ConfidenceMeter";
import { mockCurrentAIVerification } from "../data/mockAIVerifications";
import { Pill, Package, Send, ChevronDown, ChevronUp } from "lucide-react";

function AIVerification() {
  const navigate = useNavigate();
  const verification = mockCurrentAIVerification;
  const analysis = verification.aiAnalysis;
  const [expandedSection, setExpandedSection] = useState("explanation");

  const handleSendToNGO = () => {
    alert(
      "✓ Medicine sent to NGO Verification queue!\nMedicine ID: " +
        verification.medicineId +
        "\nNGO review will begin shortly."
    );
    // In a real app, this would update the status in the backend
    navigate("/organization/verify-donations");
  };

  const getRecommendationColor = () => {
    if (verification.verificationStatus === "ai-rejected")
      return "bg-red-100 border-red-300 text-red-700";
    if (verification.verificationStatus === "ai-approved")
      return "bg-green-100 border-green-300 text-green-700";
    return "bg-yellow-100 border-yellow-300 text-yellow-700";
  };

  const getRecommendationBgColor = () => {
    if (verification.verificationStatus === "ai-rejected")
      return "bg-red-50";
    if (verification.verificationStatus === "ai-approved")
      return "bg-green-50";
    return "bg-yellow-50";
  };

  return (
    <DashboardLayout>
      <div>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            AI Verification Analysis
          </h1>
          <p className="text-gray-600 mt-2">
            Medicine verification powered by AI analysis
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Medicine Info & AI Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Medicine Information Card */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Pill className="text-blue-600" size={28} />
                Medicine Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Medicine Image */}
                <div className="flex items-center justify-center bg-blue-50 rounded-lg p-8">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mb-4">
                      <Pill size={64} className="text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">Medicine Image</p>
                  </div>
                </div>

                {/* Medicine Details */}
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Medicine Name</p>
                    <p className="text-lg font-bold text-gray-800">
                      {verification.medicineName}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Category</p>
                      <p className="font-bold text-gray-800">
                        {verification.category}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Batch #</p>
                      <p className="font-bold text-gray-800">
                        {verification.batchNumber}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Expiry Date</p>
                      <p className="font-bold text-orange-700">
                        {verification.expiryDate}
                      </p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">Donor</p>
                      <p className="font-bold text-gray-800">
                        {verification.donorName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Analysis Cards */}
            <div className="bg-white rounded-2xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                AI Analysis Results
              </h2>

              <div className="space-y-4">
                <AIStatusCard
                  title="Expiry Status"
                  status={analysis.expiryStatus.status}
                  details={analysis.expiryStatus.details}
                  severity={analysis.expiryStatus.severity}
                />

                <AIStatusCard
                  title="Packaging Condition"
                  status={analysis.packagingCondition.status}
                  details={analysis.packagingCondition.details}
                  severity={analysis.packagingCondition.severity}
                />

                <AIStatusCard
                  title="Seal Status"
                  status={analysis.sealStatus.status}
                  details={analysis.sealStatus.details}
                  severity={analysis.sealStatus.severity}
                />

                <AIStatusCard
                  title="OCR Text Match"
                  status={analysis.ocrTextMatch.status}
                  details={analysis.ocrTextMatch.details}
                  severity={analysis.ocrTextMatch.severity}
                />
              </div>
            </div>

            {/* Explanation Section */}
            <div className={`${getRecommendationBgColor()} rounded-2xl shadow-md p-6 border-2 border-opacity-30`}>
              <button
                onClick={() =>
                  setExpandedSection(
                    expandedSection === "explanation" ? null : "explanation"
                  )
                }
                className="w-full flex items-center justify-between mb-4"
              >
                <h2 className="text-2xl font-bold text-gray-800">
                  📋 AI Explanation
                </h2>
                {expandedSection === "explanation" ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </button>

              {expandedSection === "explanation" && (
                <div>
                  <p className="text-gray-700 mb-6">
                    {analysis.explanation}
                  </p>

                  <div className="bg-white bg-opacity-50 rounded-lg p-4">
                    <h4 className="font-bold text-gray-800 mb-3">Key Findings:</h4>
                    <div className="space-y-2">
                      {analysis.reasoning.map((reason, index) => (
                        <p key={index} className="text-gray-700 flex items-center gap-2">
                          {reason.startsWith("✓") ? (
                            <span className="text-green-600 font-bold">✓</span>
                          ) : (
                            <span className="text-red-600 font-bold">✗</span>
                          )}
                          {reason.substring(1)}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Confidence & Timeline */}
          <div className="space-y-6">
            {/* Confidence Meter */}
            <ConfidenceMeter score={analysis.confidenceScore} />

            {/* Recommendation Card */}
            <div className={`${getRecommendationColor()} rounded-2xl shadow-md p-6 border-2`}>
              <h3 className="font-bold text-lg mb-3">Recommendation</h3>
              <p className="text-base font-semibold mb-6">
                {analysis.overallRecommendation}
              </p>

              {verification.verificationStatus !== "ai-rejected" ? (
                <button
                  onClick={handleSendToNGO}
                  className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center gap-2"
                >
                  <Send size={20} />
                  Send to NGO Verification
                </button>
              ) : (
                <div className="text-center">
                  <p className="text-sm font-semibold">
                    This medicine cannot be sent for NGO verification due to safety concerns.
                  </p>
                </div>
              )}
            </div>

            {/* Timeline */}
            <VerificationTimeline stages={verification.timeline} />
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-blue-50 rounded-2xl shadow-md p-6 border border-blue-200">
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Package size={20} className="text-blue-600" />
            About AI Verification
          </h3>
          <p className="text-gray-700">
            This AI verification system analyzes medicine images to check expiry status, packaging condition, seal integrity, and batch information. The confidence score indicates how reliable the verification is. Medicines approved by AI will be forwarded to NGO verification teams for final approval before distribution to beneficiaries.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AIVerification;
