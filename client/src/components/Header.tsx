import React from "react";
import { Link } from "react-router-dom";
import { MapPin, User, Moon } from "lucide-react";

interface HeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (value: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <header className="bg-white dark: border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4  flex-1">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center">
              {/* <MapPin className="w-5 h-5 text-white" /> */}
              <img src="/logo.png" alt="" className="h-full w-full scale-125" />
            </div>
            <Link to="/" className="text-lg font-semibold text-gray-900">
              TrafficFlow Control
            </Link>
          </div>
          <Link
            to="/dashboard"
            className="text-2xl font-bold text-gray-900 mx-auto"
          >
            Real-Time Traffic Monitoring
          </Link>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-sm text-gray-600 flex items-center space-x-4">
            <span>City: Dhanbad</span>
            <span>25-09-2025</span>
            <span>14:35</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Moon className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
