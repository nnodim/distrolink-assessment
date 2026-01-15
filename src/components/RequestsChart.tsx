import React from "react";

interface RequestsChartProps {
  data: { date: string; count: number }[];
}

export const RequestsChart: React.FC<RequestsChartProps> = ({ data }) => {
  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Requests by Day
      </h2>
      <div className="space-y-4">
        {data.map((day) => {
          const percentage = (day.count / maxCount) * 100;
          const date = new Date(day.date);
          const formattedDate = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });

          return (
            <div key={day.date} className="flex items-center gap-4">
              <div className="w-20 text-sm text-gray-600 font-medium">
                {formattedDate}
              </div>
              <div className="flex-1 bg-gray-100 rounded-full h-8 relative overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-3"
                  style={{ width: `${percentage}%` }}
                >
                  {percentage > 15 && (
                    <span className="text-white text-sm font-medium">
                      {day.count}
                    </span>
                  )}
                </div>
              </div>
              {percentage <= 15 && (
                <div className="w-12 text-sm text-gray-900 font-medium">
                  {day.count}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
