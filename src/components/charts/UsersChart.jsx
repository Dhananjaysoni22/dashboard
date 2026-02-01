import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const usersData = [
  { name: "Mon", users: 200 },
  { name: "Tue", users: 400 },
  { name: "Wed", users: 300 },
  { name: "Thu", users: 500 },
  { name: "Fri", users: 700 },
];

export default function UsersChart() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm h-80">
      <h3 className="font-semibold mb-3">Daily Active Users</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={usersData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="users" fill="#22c55e" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
