import React from "react";
import LaneStatus from "./LaneStatus";
import TrafficLight from "./TrafficLight";
import CongestionChart from "./CongestionChart";

interface CrosswaySectionProps {
  title: string;
  lanes: Array<{
    name: string;
    status: "clear" | "slow" | "congested";
    vehicles: number;
  }>;
  trafficLight: {
    currentLight: "red" | "yellow" | "green";
    timeRemaining: number;
  };
  imgSrc: string;
  congestionData: number[];
  chartColor?: "green" | "red";
}

const CrosswaySection: React.FC<CrosswaySectionProps> = ({
  title,
  lanes,
  trafficLight,
  imgSrc,
  congestionData,
  chartColor = "green",
}) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <LaneStatus lanes={lanes} />
        </div>

        {/* <div className="flex justify-center">
          <TrafficLight
            currentLight={trafficLight.currentLight}
            timeRemaining={trafficLight.timeRemaining}
          />
        </div> */}
      </div>

      {/* <CongestionChart
        data={congestionData}
        title="Congestion vs. Time  "
        color={chartColor}
      /> */}
      <img src={imgSrc} alt="" className="mt-6" />
    </div>
  );
};

export default CrosswaySection;
