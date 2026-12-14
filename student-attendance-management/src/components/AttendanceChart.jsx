
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const colors = ["#8968df", "#ec8da7", "#48b69a", "#f0b95f"];

export default function AttendanceChart({ stats }) {
  const data = [
    { name: "Present", value: stats.present },
    { name: "Absent", value: stats.absent },
    { name: "Internship placed", value: stats.placed },
    { name: "Official engagement", value: stats.engagement },
  ];

  const total = stats.total;
  const percentage = total
    ? Math.round(((stats.present + stats.engagement) / total) * 100)
    : 0;

  return (
    <div className="chart-content">
      <div className="donut-chart">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={total ? data : [{ name: "No records", value: 1 }]}
              dataKey="value"
              innerRadius={58}
              outerRadius={79}
              paddingAngle={3}
            >
              {(total ? data : [{ name: "No records", value: 1 }]).map((item, index) => (
                <Cell
                  key={item.name}
                  fill={total ? colors[index] : "#eee9f8"}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <div className="donut-center">
          <strong>{percentage}%</strong>
          <small>Attendance</small>
        </div>
      </div>

      <div className="chart-legend">
        {data.map((item, index) => (
          <div key={item.name}>
            <i style={{ background: colors[index] }} />
            <span>{item.name}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
