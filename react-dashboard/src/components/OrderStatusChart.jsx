
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip
} from "recharts";

const COLORS = {
  Completed: "#31b99a",
  Processing: "#7555e8",
  Pending: "#f2ad4b",
  Cancelled: "#e56b7b"
};

const OrderStatusChart = ({ data = [] }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  const chartData = data.filter((item) => item.value > 0);

  return (
    <div className="status-chart-content">
      <div className="status-chart-visual">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="65%"
              outerRadius="88%"
              paddingAngle={4}
              stroke="none"
            >
              {chartData.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[entry.name] || "#aaa"}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value, name) => [`${value} orders`, name]}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="donut-center">
          <strong>{total}</strong>
          <span>Total Orders</span>
        </div>
      </div>

      <div className="status-legend">
        {data.map((item) => (
          <div className="status-legend-item" key={item.name}>
            <div className="status-legend-label">
              <span
                className="status-dot"
                style={{ background: COLORS[item.name] || "#aaa" }}
              />
              <span>{item.name}</span>
            </div>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderStatusChart;
