import React from "react";
import { MapPin } from "lucide-react";

interface MapNode {
  id: string;
  x: number;
  y: number;
  status: "clear" | "congested";
  isMain?: boolean;
}

const CrosswayMap: React.FC = () => {
  const nodes: MapNode[] = [
    { id: "n1", x: 45, y: 120, status: "clear" },
    { id: "n2", x: 95, y: 120, status: "clear" },
    { id: "n3", x: 145, y: 120, status: "clear" },
    { id: "n4", x: 45, y: 170, status: "clear" },
    { id: "n5", x: 95, y: 170, status: "congested" },
    { id: "n6", x: 145, y: 170, status: "clear" },
    { id: "n7", x: 45, y: 220, status: "clear" },
    { id: "n8", x: 95, y: 220, status: "clear" },
    { id: "n9", x: 145, y: 220, status: "congested" },
    { id: "n10", x: 45, y: 270, status: "clear" },
    { id: "n11", x: 95, y: 270, status: "congested" },
    { id: "n12", x: 145, y: 270, status: "congested" },
    { id: "n13", x: 45, y: 320, status: "clear" },
    { id: "n14", x: 95, y: 320, status: "clear" },
    { id: "n15", x: 145, y: 320, status: "clear" },
  ];

  return (
    <div className="bg-gray-800 h-full p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-lg font-semibold">Crossway Map</h2>
        <button className="text-gray-400 hover:text-white transition-colors">
          <MapPin className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative bg-gray-900 rounded-lg p-6"
        style={{ height: "400px" }}
      >
        <svg className="w-full h-full">
          {/* Grid lines */}
          <defs>
            <pattern
              id="grid"
              width="50"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke="#374151"
                strokeWidth="1"
                opacity="0.3"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Connection lines */}
          {nodes.map((node, index) => {
            const rightNode = nodes.find(
              (n) => n.x === node.x + 50 && n.y === node.y
            );
            const bottomNode = nodes.find(
              (n) => n.x === node.x && n.y === node.y + 50
            );

            return (
              <g key={`lines-${node.id}`}>
                {rightNode && (
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={rightNode.x}
                    y2={rightNode.y}
                    stroke="#4B5563"
                    strokeWidth="2"
                    opacity="0.6"
                  />
                )}
                {bottomNode && (
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={bottomNode.x}
                    y2={bottomNode.y}
                    stroke="#4B5563"
                    strokeWidth="2"
                    opacity="0.6"
                  />
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => (
            <circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r="12"
              fill={node.status === "clear" ? "#10B981" : "#EF4444"}
              stroke="#1F2937"
              strokeWidth="2"
              className="hover:scale-101 transition-transform cursor-pointer"
            />
          ))}
        </svg>
      </div>

      <div className="mt-4 flex items-center justify-center space-x-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-gray-300">Clear</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="text-gray-300">Congested</span>
        </div>
      </div>
    </div>
  );
};

export default CrosswayMap;
