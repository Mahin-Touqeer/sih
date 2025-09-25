export const mockCrosswayData = {
  alpha: {
    lanes: [
      { name: "LANE 1 ", status: "clear" as const, vehicles: 2 },
      { name: "LANE 2 ", status: "congested" as const, vehicles: 9 },
      { name: "LANE 2 ", status: "congested" as const, vehicles: 11 },
      { name: "LANE 2 ", status: "clear" as const, vehicles: 5 },
      { name: "LANE 2 ", status: "congested" as const, vehicles: 10 },
      { name: "LANE 2 ", status: "clear" as const, vehicles: 4 },
    ],
    trafficLight: { currentLight: "green" as const, timeRemaining: 45 },
    congestionData: [10, 15, 20, 25, 35, 30, 28, 32, 25, 20, 18, 15],
  },

  beta: {
    lanes: [
      { name: "LANE 1 ", status: "clear" as const, vehicles: 2 },
      { name: "LANE 2 ", status: "clear" as const, vehicles: 3 },
      { name: "LANE 3 ", status: "clear" as const, vehicles: 4 },
      { name: "LANE 4 ", status: "congested" as const, vehicles: 5 },
      { name: "LANE 5 ", status: "clear" as const, vehicles: 2 },
      { name: "LANE 6 ", status: "clear" as const, vehicles: 3 },
    ],
    trafficLight: { currentLight: "green" as const, timeRemaining: 38 },
    congestionData: [8, 12, 18, 22, 30, 28, 25, 30, 22, 18, 16, 12],
  },

  gamma: {
    lanes: [
      { name: "LANE 1 CLEAR", status: "clear" as const, vehicles: 9 },
      { name: "CLEAR", status: "clear" as const, vehicles: 7 },
      { name: "LANE 1 CONGESTED", status: "congested" as const, vehicles: 45 },
    ],
    trafficLight: { currentLight: "red" as const, timeRemaining: 22 },
    congestionData: [15, 18, 22, 28, 32, 35, 38, 40, 35, 30, 28, 25],
  },

  delta: {
    lanes: [
      { name: "LANE 1 SLOW", status: "slow" as const, vehicles: 28 },
      { name: "CLEAR", status: "clear" as const, vehicles: 11 },
      { name: "LANE 1 CONGESTED", status: "congested" as const, vehicles: 52 },
    ],
    trafficLight: { currentLight: "red" as const, timeRemaining: 15 },
    congestionData: [25, 30, 35, 42, 45, 48, 50, 52, 48, 45, 42, 38],
  },
};
