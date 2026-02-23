import React from "react";
import { Users, Clock, AlertTriangle } from "lucide-react";

interface AirportCrowdPredictorProps {
  departureTime: string; // ISO string
  historicalTrend?: number; // 1-10, default to random or 5
}

export default function AirportCrowdPredictor({
  departureTime,
  historicalTrend = 5,
}: AirportCrowdPredictorProps) {
  const date = new Date(departureTime);

  // Logic Helpers
  const isWeekend = () => {
    const day = date.getDay(); // 0 is Sunday, 6 is Saturday, 5 is Friday
    return day === 0 || day === 6 || day === 5;
  };

  const isPeakHours = () => {
    const hours = date.getHours();
    // 6 AM - 9 AM (6, 7, 8) or 5 PM - 8 PM (17, 18, 19)
    return (hours >= 6 && hours < 9) || (hours >= 17 && hours < 20);
  };

  // Simple holiday check (mock)
  // In a real app, you'd check against a holiday calendar API
  const isHoliday = () => {
    // Let's just say Dec 25, Jan 1, etc.
    const month = date.getMonth(); // 0-11
    const day = date.getDate();
    if ((month === 11 && day === 25) || (month === 0 && day === 1)) {
        return true;
    }
    return false;
  };

  // Weighted Scoring System
  let score = 0;
  
  if (isHoliday()) score += 4;
  if (isWeekend()) score += 2;
  if (isPeakHours()) score += 3;
  
  // Historical trend contribution (scale 1-10)
  // Let's assume historicalTrend 1-10 maps to 1-5 points roughly
  // 1-2: +1, 3-4: +2, 5-6: +3, 7-8: +4, 9-10: +5
  const trendPoints = Math.ceil(historicalTrend / 2);
  score += trendPoints;

  // Determine Level
  let level: "Low" | "Medium" | "High" = "Low";
  if (score >= 9) level = "High";
  else if (score >= 5) level = "Medium";
  else level = "Low";

  // UI Config based on Level
  const config = {
    Low: {
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      iconColor: "text-green-500",
      label: "Low Crowd",
      suggestion: "Smooth transit expected. Standard 2-hour arrival recommended.",
      barWidth: "33%",
      barColor: "bg-green-500",
    },
    Medium: {
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      iconColor: "text-yellow-500",
      label: "Moderate Crowd",
      suggestion: "Moderate activity. Leave 2.5 hours before departure.",
      barWidth: "66%",
      barColor: "bg-yellow-500",
    },
    High: {
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      iconColor: "text-red-500",
      label: "Heavy Crowd",
      suggestion: "Heavy congestion expected. Leave 3.5 hours before departure. Long security queues likely.",
      barWidth: "100%",
      barColor: "bg-red-500",
    },
  };

  const currentConfig = config[level];

  return (
    <div className={`mt-6 p-4 rounded-xl border ${currentConfig.borderColor} ${currentConfig.bgColor} shadow-sm`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full bg-white shadow-sm ${currentConfig.color}`}>
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`font-bold ${currentConfig.color} text-lg`}>
              {currentConfig.label}
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              {currentConfig.suggestion}
            </p>
          </div>
        </div>
        <div className="hidden md:block text-right">
           <div className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-semibold">Crowd Index</div>
           <div className="text-2xl font-bold text-gray-800">{score}/15</div>
        </div>
      </div>

      {/* Progress Bar Visual */}
      <div className="mt-4 w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div 
          className={`h-2.5 rounded-full ${currentConfig.barColor} transition-all duration-500 ease-out`} 
          style={{ width: currentConfig.barWidth }}
        ></div>
      </div>

      {/* Factors */}
      <div className="flex gap-4 mt-3 text-xs text-gray-500">
        {isPeakHours() && (
            <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" /> Peak Hours
            </span>
        )}
        {isWeekend() && (
            <span className="flex items-center gap-1">
                <Users className="w-3 h-3" /> Weekend
            </span>
        )}
        {isHoliday() && (
            <span className="flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> Holiday Season
            </span>
        )}
      </div>
    </div>
  );
}
