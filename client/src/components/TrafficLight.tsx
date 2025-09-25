import React from 'react';

interface TrafficLightProps {
  currentLight: 'red' | 'yellow' | 'green';
  timeRemaining: number;
}

const TrafficLight: React.FC<TrafficLightProps> = ({ currentLight, timeRemaining }) => {
  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="bg-gray-800 rounded-lg p-3">
        <div className="space-y-2">
          <div className={`w-4 h-4 rounded-full ${currentLight === 'red' ? 'bg-red-500' : 'bg-gray-600'}`}></div>
          <div className={`w-4 h-4 rounded-full ${currentLight === 'yellow' ? 'bg-yellow-500' : 'bg-gray-600'}`}></div>
          <div className={`w-4 h-4 rounded-full ${currentLight === 'green' ? 'bg-green-500' : 'bg-gray-600'}`}></div>
        </div>
      </div>
      <div className="text-xs text-center">
        <div className="font-medium">{timeRemaining}s</div>
        <div className="text-gray-500 capitalize">{currentLight}</div>
      </div>
    </div>
  );
};

export default TrafficLight;