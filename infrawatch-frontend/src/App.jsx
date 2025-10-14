import React from "react";
import CpuChart from "./components/CpuChart";
import { useWebSocket } from "./hooks/useWebSocket";

const App = () => {
  const metric = useWebSocket("ws://localhost:8080/ws");

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "50px" }}>
      <h1>‚öôÔ∏è InfraWatch Dashboard</h1>
      {metric ? (
        <div>
          <h3>Live System Metrics</h3>
          <CpuChart metric={metric} />
          <p>
            Ì∑† CPU: {metric.cpuUsage.toFixed(2)}% | Ì≤æ Memory: {metric.memoryUsage.toFixed(2)}% | Ì≥Ä Disk: {metric.diskUsage.toFixed(2)}%
          </p>
        </div>
      ) : (
        <p>Connecting to backend...</p>
      )}
    </div>
  );
};

export default App;
