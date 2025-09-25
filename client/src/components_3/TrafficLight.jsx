import { useEffect, useRef, useState } from "react";
import { Camera, Wifi, WifiOff, Circle } from "lucide-react";

function TrafficLight() {
  const videoRef = useRef(null);
  const [signal, setSignal] = useState("RED");
  const [connectionStatus, setConnectionStatus] = useState("CONNECTING");
  const [isVideoReady, setIsVideoReady] = useState(false);

  const getSignalColor = (signal) => {
    switch (signal) {
      case "RED":
        return "text-red-500";
      case "YELLOW":
        return "text-yellow-500";
      case "GREEN":
        return "text-green-500";
      default:
        return "text-gray-500";
    }
  };

  const getSignalBgColor = (signal) => {
    switch (signal) {
      case "RED":
        return "bg-red-50 border-red-200";
      case "YELLOW":
        return "bg-yellow-50 border-yellow-200";
      case "GREEN":
        return "bg-green-50 border-green-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const getConnectionStatusColor = (status) => {
    switch (status) {
      case "CONNECTED":
        return "text-green-600";
      case "DISCONNECTED":
        return "text-red-600";
      default:
        return "text-yellow-600";
    }
  };

  useEffect(() => {
    let ws;
    let interval;

    async function init() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
        videoRef.current.srcObject = stream;
        setIsVideoReady(true);

        const wsUrl =
          window.location.origin === "http://localhost:5173"
            ? "ws://localhost:8000/signal"
            : "wss://traffic-light-server.herokuapp.com/signal";

        ws = new WebSocket(wsUrl);

        ws.onopen = () => {
          setConnectionStatus("CONNECTED");
        };

        ws.onclose = () => {
          setConnectionStatus("DISCONNECTED");
        };

        ws.onerror = () => {
          setConnectionStatus("DISCONNECTED");
        };

        ws.onmessage = (msg) => {
          setSignal(msg.data);
        };

        // send frames every 100ms
        interval = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            const video = videoRef.current;

            if (video && video.videoWidth > 0) {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
              ctx.drawImage(video, 0, 0);

              canvas.toBlob(
                (blob) => {
                  if (blob) {
                    blob.arrayBuffer().then((buffer) => {
                      ws.send(buffer);
                    });
                  }
                },
                "image/jpeg",
                0.7
              );
            }
          }
        }, 100);
      } catch (error) {
        console.error("Error initializing:", error);
        setConnectionStatus("DISCONNECTED");
      }
    }

    init();

    return () => {
      if (interval) clearInterval(interval);
      if (ws) ws.close();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Smart Traffic Light System
          </h1>
          <p className="text-gray-600 text-lg">
            AI-powered traffic signal detection and monitoring
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Video Feed */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Camera className="w-5 h-5 text-white" />
                    <h2 className="text-xl font-semibold text-white">
                      Live Camera Feed
                    </h2>
                  </div>
                  <div className="flex items-center space-x-2">
                    {connectionStatus === "CONNECTED" ? (
                      <Wifi className="w-5 h-5 text-green-300" />
                    ) : (
                      <WifiOff className="w-5 h-5 text-red-300" />
                    )}
                    <span
                      className={`text-sm font-medium ${
                        connectionStatus === "CONNECTED"
                          ? "text-green-300"
                          : "text-red-300"
                      }`}
                    >
                      {connectionStatus}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="relative">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className="w-full rounded-xl shadow-lg border border-gray-200"
                    style={{ maxHeight: "400px", objectFit: "cover" }}
                  />
                  {!isVideoReady && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-xl">
                      <div className="text-center">
                        <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500">Initializing camera...</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Status Panel */}
          <div className="space-y-6">
            {/* Current Signal */}
            <div
              className={`bg-white rounded-2xl shadow-xl border-2 ${getSignalBgColor(
                signal
              )} p-6 transition-all duration-300`}
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center shadow-lg">
                      <Circle
                        className={`w-16 h-16 ${getSignalColor(
                          signal
                        )} fill-current`}
                      />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                      <Circle
                        className={`w-3 h-3 ${getSignalColor(
                          signal
                        )} fill-current animate-pulse`}
                      />
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Current Signal
                </h3>
                <div
                  className={`text-3xl font-bold ${getSignalColor(
                    signal
                  )} mb-2`}
                >
                  {signal}
                </div>
                <p className="text-sm text-gray-600">
                  Detected via AI analysis
                </p>
              </div>
            </div>

            {/* System Status */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                System Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Connection</span>
                  <span
                    className={`font-semibold ${getConnectionStatusColor(
                      connectionStatus
                    )}`}
                  >
                    {connectionStatus}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Camera</span>
                  <span
                    className={`font-semibold ${
                      isVideoReady ? "text-green-600" : "text-yellow-600"
                    }`}
                  >
                    {isVideoReady ? "ACTIVE" : "INITIALIZING"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">AI Detection</span>
                  <span className="font-semibold text-blue-600">RUNNING</span>
                </div>
              </div>
            </div>

            {/* Signal History */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Signal Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 text-red-500 fill-current" />
                  <span>RED - Stop signal</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 text-yellow-500 fill-current" />
                  <span>YELLOW - Caution signal</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 text-green-500 fill-current" />
                  <span>GREEN - Go signal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pb-8">
          <p className="text-gray-500 text-sm">
            Smart Traffic Management System • Real-time AI Detection
          </p>
        </div>
      </div>
    </div>
  );
}

export default TrafficLight;
