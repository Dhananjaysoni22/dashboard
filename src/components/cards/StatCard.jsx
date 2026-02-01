export default function StatCard({ title, value, change }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm flex flex-col gap-1">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
      <span
        className={`text-sm ${change > 0 ? "text-green-600" : "text-red-600"}`}
      >
        {change > 0 ? "▲" : "▼"} {Math.abs(change)}%
      </span>
    </div>
  );
}
