
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from 'recharts';

const COLORS = [
  '#A78BFA',
  '#F9A8D4',
  '#93C5FD',
  '#FCD34D',
  '#86EFAC',
  '#FDA4AF',
  '#C4B5FD',
  '#67E8F9'
];

function Charts({ transactions = [] }) {
  const expenses = transactions.filter(
    (item) => item.type === 'expense'
  );

  const income = transactions.filter(
    (item) => item.type === 'income'
  );

  // Prepare category-wise expense data
  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      const category = item.category || 'Other';

      if (!acc[category]) {
        acc[category] = { name: category, value: 0 };
      }

      acc[category].value += Number(item.amount) || 0;
      return acc;
    }, {})
  );

  // Prepare income vs expense data
  const comparisonData = [
    {
      name: 'Income',
      amount: income.reduce(
        (total, item) => total + Number(item.amount || 0),
        0
      )
    },
    {
      name: 'Expense',
      amount: expenses.reduce(
        (total, item) => total + Number(item.amount || 0),
        0
      )
    }
  ];

  // Prepare daily expense trend
  const dailyData = Object.values(
    expenses.reduce((acc, item) => {
      const date = item.date;

      if (!acc[date]) {
        acc[date] = { date, amount: 0 };
      }

      acc[date].amount += Number(item.amount) || 0;
      return acc;
    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section className="charts-section" id="analytics">
      <div className="section-heading">
        <div>
          <h2>Financial Analytics</h2>
          <p>Understand where your money goes.</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Expenses by Category</h3>

          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-chart-data">No expense data available yet.</p>
          )}
        </div>

        <div className="chart-card">
          <h3>Income vs Expenses</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="amount"
                fill="#A78BFA"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card full-width-chart">
          <h3>Daily Expense Trend</h3>

          {dailyData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="amount"
                  name="Daily Expense"
                  stroke="#EC8FC1"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="no-chart-data">No daily expense data available yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Charts;
