
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const formatCurrency = (value) =>
  `₹${Number(value).toLocaleString("en-IN")}`;

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="custom-chart-tooltip">
      <strong>{label}</strong>
      {payload.map((item) => (
        <div key={item.dataKey} style={{ color: item.color }}>
          {item.name}: {formatCurrency(item.value)}
        </div>
      ))}
    </div>
  );
};

const SalesChart = ({ data = [] }) => {
  return (
    <div className="sales-trend">
      <div className="chart-heading">
        <div>
          <h3>Revenue &amp; Sales</h3>
          <p>Monthly performance overview</p>
        </div>
        <span className="chart-period">2026 Overview</span>
      </div>

      <div className="line-chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 12, right: 12, left: 8, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#eeedf5"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9997aa", fontSize: 11 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9997aa", fontSize: 10 }}
              tickFormatter={(value) =>
                value >= 1000
                  ? `₹${(value / 1000).toFixed(0)}k`
                  : `₹${value}`
              }
              width={48}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend
              verticalAlign="top"
              align="right"
              height={35}
              iconType="circle"
              wrapperStyle={{ fontSize: "11px", color: "#77758b" }}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#7555e8"
              strokeWidth={3}
              dot={{ r: 3, fill: "#7555e8", strokeWidth: 0 }}
              activeDot={{ r: 6, stroke: "#ffffff", strokeWidth: 3 }}
            />

            <Line
              type="monotone"
              dataKey="sales"
              name="Sales"
              stroke="#31b9a5"
              strokeWidth={3}
              dot={{ r: 3, fill: "#31b9a5", strokeWidth: 0 }}
              activeDot={{ r: 6, stroke: "#ffffff", strokeWidth: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
