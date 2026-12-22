import { CheckCircle, AlertCircle, XCircle } from "lucide-react";

function AIStatusCard({ title, status, details, severity = "safe" }) {
  const getSeverityColor = () => {
    switch (severity) {
      case "safe":
        return "bg-green-50 border-green-300 text-green-700";
      case "warning":
        return "bg-yellow-50 border-yellow-300 text-yellow-700";
      case "danger":
        return "bg-red-50 border-red-300 text-red-700";
      default:
        return "bg-blue-50 border-blue-300 text-blue-700";
    }
  };

  const getSeverityIcon = () => {
    switch (severity) {
      case "safe":
        return <CheckCircle size={24} className="text-green-600" />;
      case "warning":
        return <AlertCircle size={24} className="text-yellow-600" />;
      case "danger":
        return <XCircle size={24} className="text-red-600" />;
      default:
        return <AlertCircle size={24} className="text-blue-600" />;
    }
  };

  const getBadgeColor = () => {
    switch (severity) {
      case "safe":
        return "bg-green-100 text-green-700 border-green-300";
      case "warning":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "danger":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-blue-100 text-blue-700 border-blue-300";
    }
  };

  return (
    <div className={`rounded-lg border-2 p-4 ${getSeverityColor()}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">{getSeverityIcon()}</div>
        <div className="flex-1">
          <h3 className="font-bold text-sm mb-1">{title}</h3>
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getBadgeColor()}`}>
              {status}
            </span>
          </div>
          <p className="text-sm">{details}</p>
        </div>
      </div>
    </div>
  );
}

export default AIStatusCard;
