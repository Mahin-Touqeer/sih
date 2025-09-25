import { useState } from "react";
import Header from "../components/Header";

function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <div className="flex h-[calc(100vh-68.8px)] bg-gray-100">
        <div className="flex-1 p-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <video
              className="w-full h-full rounded-lg"
              controls
              autoPlay
              loop
              muted
            >
              <source src="/without.mp4" type="video/mp4" />
            </video>
            <h3 className="text-xl font-bold text-gray-900 mt-4">
              ❌ Without AI Reinforcement Learning
            </h3>
          </div>
        </div>
        <div className="flex-1 p-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <video
              className="w-full h-full rounded-lg"
              controls
              autoPlay
              loop
              muted
            >
              <source src="/with.mp4" type="video/mp4" />
            </video>
            <h3 className="text-xl font-bold text-gray-900 mt-4">
              ✅ With AI Reinforcement Learning
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
