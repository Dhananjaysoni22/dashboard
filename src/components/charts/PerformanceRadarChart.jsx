import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const performanceData = [
  { subject: "Quality", A: 120, B: 110, fullMark: 150 },
  { subject: "Speed", A: 98, B: 130, fullMark: 150 },
  { subject: "Reliability", A: 86, B: 130, fullMark: 150 },
  { subject: "Support", A: 99, B: 100, fullMark: 150 },
  { subject: "UX", A: 85, B: 90, fullMark: 150 },
];

export default function PerformanceRadarChart() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm h-80">
      <h3 className="font-semibold mb-3">Performance Metrics</h3>
      <ResponsiveContainer width="100%" height="90%">
        <RadarChart data={performanceData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis />
          <Radar
            name="Team A"
            dataKey="A"
            stroke="#6366f1"
            fill="#6366f1"
            fillOpacity={0.6}
          />
          <Radar
            name="Team B"
            dataKey="B"
            stroke="#22c55e"
            fill="#22c55e"
            fillOpacity={0.4}
          />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
