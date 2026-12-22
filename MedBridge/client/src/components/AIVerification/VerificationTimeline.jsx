import { CheckCircle, Clock } from "lucide-react";

function VerificationTimeline({ stages }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Verification Timeline</h3>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-5 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-blue-300 to-blue-100"></div>

        {/* Timeline Items */}
        <div className="space-y-6">
          {stages.map((stage, index) => (
            <div key={index} className="relative pl-16">
              {/* Timeline Dot */}
              <div
                className={`absolute -left-2 top-1 w-12 h-12 rounded-full flex items-center justify-center ${
                  stage.completed
                    ? "bg-green-500 text-white"
                    : "bg-gray-300 text-gray-600"
                }`}
              >
                {stage.completed ? (
                  <CheckCircle size={24} />
                ) : (
                  <Clock size={24} />
                )}
              </div>

              {/* Stage Content */}
              <div>
                <h4 className="font-bold text-lg text-gray-800">
                  {stage.stage}
                </h4>
                {stage.timestamp && (
                  <p className="text-sm text-gray-500">
                    {new Date(stage.timestamp).toLocaleString()}
                  </p>
                )}
                {!stage.completed && (
                  <p className="text-sm text-gray-400 italic">Pending...</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VerificationTimeline;
