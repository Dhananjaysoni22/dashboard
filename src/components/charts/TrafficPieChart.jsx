import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const trafficData = [
  { name: "Organic", value: 400 },
  { name: "Referral", value: 300 },
  { name: "Social", value: 300 },
  { name: "Ads", value: 200 },
];

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];

export default function TrafficPieChart() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm h-80">
      <h3 className="font-semibold mb-3">Traffic Sources</h3>
      <ResponsiveContainer width="100%" height="90%">
        <PieChart>
          <Pie
            data={trafficData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {trafficData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
