import React, { useState } from "react";
import StatCard from "../components/cards/StatCard";
import SalesChart from "../components/charts/SalesChart";
import UsersChart from "../components/charts/UsersChart";
import TrafficPieChart from "../components/charts/TrafficPieChart";
import RevenueAreaChart from "../components/charts/RevenueAreaChart";
import PerformanceRadarChart from "../components/charts/PerformanceRadarChart";

function Dashboard() {
  const charts = [
    { component: SalesChart, title: "Monthly Sales" },
    { component: UsersChart, title: "Daily Active Users" },
    { component: TrafficPieChart, title: "Traffic Sources" },
    { component: RevenueAreaChart, title: "Revenue Over Time" },
    { component: PerformanceRadarChart, title: "Performance Metrics" },
  ];

  const [activeChart, setActiveChart] = useState(null);

  return (
    <div className="relative space-y-6 px-4 sm:px-6 lg:px-8">
      {/* Background overlay when a chart is active */}
      {activeChart !== null && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setActiveChart(null)}
        />
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        <StatCard title="Revenue" value="$24,500" change={12} />
        <StatCard title="Users" value="1,240" change={8} />
        <StatCard title="Orders" value="320" change={-3} />
        <StatCard title="Growth" value="18%" change={5} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
        {charts.map((item, idx) => {
          const Chart = item.component;
          const isActive = activeChart === idx;

          return (
            <div
              key={idx}
              onClick={() => setActiveChart(idx)}
              className={`
                bg-white rounded-xl shadow-sm p-5 cursor-pointer transform transition-all duration-500
                ${
                  isActive
                    ? "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[95%] sm:w-[90%] md:w-[85%] h-[70%] sm:h-[75%] md:h-[80%] scale-105 shadow-2xl"
                    : "hover:scale-105 hover:shadow-2xl hover:backdrop-blur-sm"
                }
              `}
            >
              <Chart />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard;
