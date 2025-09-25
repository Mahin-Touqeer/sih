import React from 'react';

interface Lane {
  name: string;
  status: 'clear' | 'slow' | 'congested';
  vehicles: number;
}

interface LaneStatusProps {
  lanes: Lane[];
}

const LaneStatus: React.FC<LaneStatusProps> = ({ lanes }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'clear':
        return 'bg-green-500';
      case 'slow':
        return 'bg-yellow-500';
      case 'congested':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'clear':
        return 'CLEAR';
      case 'slow':
        return 'SLOW';
      case 'congested':
        return 'CONGESTED';
      default:
        return 'UNKNOWN';
    }
  };

  return (
    <div className="space-y-3">
      {lanes.map((lane, index) => (
        <div key={index} className="flex items-center justify-between">
          <div className="flex-1">
            <div className="text-xs text-gray-600 mb-1">{lane.name}</div>
            <div className={`h-6 rounded-full ${getStatusColor(lane.status)} relative overflow-hidden`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-medium text-white">
                  {getStatusText(lane.status)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="ml-4 text-right">
            <div className="text-xs text-gray-500">Vehicles</div>
            <div className="text-sm font-medium">{lane.vehicles}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LaneStatus;