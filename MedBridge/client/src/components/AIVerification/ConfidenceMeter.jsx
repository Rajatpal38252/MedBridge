function ConfidenceMeter({ score }) {
  const getConfidenceColor = () => {
    if (score >= 90) return "from-green-400 to-green-600";
    if (score >= 75) return "from-blue-400 to-blue-600";
    if (score >= 50) return "from-yellow-400 to-yellow-600";
    if (score >= 25) return "from-orange-400 to-orange-600";
    return "from-red-400 to-red-600";
  };

  const getConfidenceLabel = () => {
    if (score >= 90) return "Very High";
    if (score >= 75) return "High";
    if (score >= 50) return "Moderate";
    if (score >= 25) return "Low";
    return "Very Low";
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-8">
      <h3 className="text-xl font-bold text-gray-800 mb-6">AI Confidence Score</h3>

      <div className="flex flex-col items-center">
        {/* Circular Meter */}
        <div className="relative w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          {/* Gradient Circle Background */}
          <div
            className={`absolute w-40 h-40 rounded-full bg-gradient-to-br ${getConfidenceColor()}`}
            style={{
              clipPath: `polygon(50% 50%, 50% 0%, ${
                50 + 50 * Math.cos((score / 100) * Math.PI * 2 - Math.PI / 2)
              }% ${
                50 + 50 * Math.sin((score / 100) * Math.PI * 2 - Math.PI / 2)
              }%)`,
            }}
          ></div>

          {/* Inner White Circle */}
          <div className="absolute w-32 h-32 rounded-full bg-white flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-gray-800">{score}%</div>
            <div className="text-xs text-gray-500 mt-1">Confidence</div>
          </div>
        </div>

        {/* Confidence Label */}
        <div className="text-center">
          <h4 className="text-2xl font-bold text-gray-800">
            {getConfidenceLabel()} Confidence
          </h4>
          <p className="text-gray-600 mt-2">
            {score >= 90
              ? "Excellent verification results"
              : score >= 75
              ? "Good verification results"
              : score >= 50
              ? "Moderate verification - review recommended"
              : "Low confidence - requires additional review"}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full mt-8">
          <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${getConfidenceColor()}`}
              style={{ width: `${score}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfidenceMeter;
