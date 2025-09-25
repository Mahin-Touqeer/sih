import React from "react";

interface CongestionChartProps {
  data: number[];
  title: string;
  color?: "green" | "red";
}

const CongestionChart: React.FC<CongestionChartProps> = ({
  data,
  title,
  color = "green",
}) => {
  const maxValue = Math.max(...data);
  const chartColor = color === "green" ? "#10B981" : "#EF4444";

  return (
    <div className="mt-4">
      <div className="text-sm font-medium text-gray-700 mb-2">{title}</div>
      <div className="bg-gray-50 rounded-lg p-4">
        <svg className="w-full h-20">
          <defs>
            <linearGradient
              id={`gradient-${color}`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor={chartColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor={chartColor} stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          <line
            x1="0"
            y1="20"
            x2="100%"
            y2="20"
            stroke="#E5E7EB"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="0"
            y1="40"
            x2="100%"
            y2="40"
            stroke="#E5E7EB"
            strokeWidth="1"
            opacity="0.5"
          />
          <line
            x1="0"
            y1="60"
            x2="100%"
            y2="60"
            stroke="#E5E7EB"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Data area */}
          <path
            d={`M 0,60 ${data
              .map((value, index) => {
                const x = (index / (data.length - 1)) * 100;
                const y = 60 - (value / maxValue) * 40;
                return `L ${x}%,${y}`;
              })
              .join(" ")} L 100%,60 Z`}
            fill={`url(#gradient-${color})`}
            fillOpacity="0.6"
          />

          {/* Data line */}
          <path
            d={`M ${data
              .map((value, index) => {
                const x = (index / (data.length - 1)) * 100;
                const y = 60 - (value / maxValue) * 40;
                return `${index === 0 ? "M" : "L"} ${x}%,${y}`;
              })
              .join(" ")}`}
            fill="none"
            stroke={chartColor}
            strokeWidth="2"
          />

          {/* Data points */}
          {data.map((value, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 60 - (value / maxValue) * 40;
            return (
              <circle key={index} cx={`${x}%`} cy={y} r="2" fill={chartColor} />
            );
          })}
        </svg>
        <hr />
        <div className="flex justify-center text-xs text-gray-500 mt-2">
          {/* <span>Cars</span> */}
          {/* <span>Car Count</span> */}
          <span>Time (mins)</span>
          {/* <span>Time (clock)</span> */}
          {/* <span>14:00pm</span> */}
        </div>
      </div>
    </div>
  );
};

export default CongestionChart;
