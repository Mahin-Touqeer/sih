import { useState } from "react";
import Header from "./components/Header";
import CrosswayMap from "./components/CrosswayMap";
import CrosswaySection from "./components/CrosswaySection";
import { mockCrosswayData } from "./data/mockData";

function Dashboard() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      <div className="flex h-[calc(100vh-68.8px)]">
        {/* Sidebar */}
        <div className="w-80 flex-shrink-0">
          <CrosswayMap />
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 max-w-7xl">
            <CrosswaySection
              title="Crossway A (❌ Without AI Reinforcement Learning)"
              lanes={mockCrosswayData.alpha.lanes}
              imgSrc="/RL_removed.png"
              trafficLight={mockCrosswayData.alpha.trafficLight}
              congestionData={mockCrosswayData.alpha.congestionData}
              chartColor="green"
            />

            <CrosswaySection
              title="Crossway B (✅ With AI Reinforcement Learning)"
              imgSrc="/RL_applied.png"
              lanes={mockCrosswayData.beta.lanes}
              trafficLight={mockCrosswayData.beta.trafficLight}
              congestionData={mockCrosswayData.beta.congestionData}
              chartColor="green"
            />

            {/* <CrosswaySection
              title="Crossway Gamma"
              lanes={mockCrosswayData.gamma.lanes}
              trafficLight={mockCrosswayData.gamma.trafficLight}
              congestionData={mockCrosswayData.gamma.congestionData}
              chartColor="green"
            />

            <CrosswaySection
              title="Crossway Delta"
              lanes={mockCrosswayData.delta.lanes}
              trafficLight={mockCrosswayData.delta.trafficLight}
              congestionData={mockCrosswayData.delta.congestionData}
              chartColor="red"
            /> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
