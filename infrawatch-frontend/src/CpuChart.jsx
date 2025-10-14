import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

const CpuChart = ({ metric }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = new Chart(chartRef.current, {
        type: "line",
        data: {
          labels: [],
          datasets: [
            {
              label: "CPU Usage (%)",
              data: [],
              borderColor: "#4CAF50",
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          animation: false,
          scales: {
            y: { min: 0, max: 100 },
          },
        },
      });
    }

    const chart = chartInstance.current;
    const label = new Date(metric.timestamp).toLocaleTimeString();
    const data = metric.cpuUsage;

    chart.data.labels.push(label);
    chart.data.datasets[0].data.push(data);

    if (chart.data.labels.length > 20) {
      chart.data.labels.shift();
      chart.data.datasets[0].data.shift();
    }

    chart.update();
  }, [metric]);

  return (
    <div style={{ width: "600px", margin: "auto" }}>
      <canvas ref={chartRef} />
    </div>
  );
};

export default CpuChart;
