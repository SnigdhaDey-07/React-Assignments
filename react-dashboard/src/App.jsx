
import { useMemo, useState } from "react";

import AttachMoney from "@mui/icons-material/AttachMoney";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import Group from "@mui/icons-material/Group";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import FilterAltOutlined from "@mui/icons-material/FilterAltOutlined";
import RestartAlt from "@mui/icons-material/RestartAlt";

import { orders } from "./data/orders";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import SalesTrend from "./components/SalesTrend";
import OrderStatusChart from "./components/OrderStatusChart";
import OrdersTable from "./components/OrdersTable";

import "./App.css";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Number(amount || 0));

const formatDate = (date) =>
  new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

function StatusBadge({ status }) {
  const classMap = {
    Paid: "completed",
    Refunded: "cancelled",
    Pending: "pending"
  };

  return (
    <span className={`status-badge status-${classMap[status] || "pending"}`}>
      <span className="status-indicator" />
      {status}
    </span>
  );
}

function DataTable({ columns, rows, emptyMessage = "No records found." }) {
  if (!rows.length) {
    return <div className="empty-orders">{emptyMessage}</div>;
  }

  return (
    <div className="orders-table-wrapper">
      <table className="orders-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label}>{column.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={row.id || row.name || index}>
              {columns.map((column) => (
                <td key={column.label}>
                  {column.render
                    ? column.render(row)
                    : row[column.key] ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // FILTER ORDERS
  const filteredOrders = useMemo(() => {
    const term = search.trim().toLowerCase();

    return orders.filter((order) => {
      const date = String(order.date || "");

      const matchesDate =
        date >= startDate && date <= endDate;

      const matchesCategory =
        category === "All" || order.category === category;

      const matchesStatus =
        status === "All" || order.status === status;

      const matchesSearch =
        !term ||
        [
          order.id,
          order.customer,
          order.product,
          order.category
        ].some((value) =>
          String(value || "").toLowerCase().includes(term)
        );

      return (
        matchesDate &&
        matchesCategory &&
        matchesStatus &&
        matchesSearch
      );
    });
  }, [startDate, endDate, category, status, search]);

  // SUMMARY
  const totalRevenue = filteredOrders.reduce(
    (sum, order) => sum + Number(order.amount || 0),
    0
  );

  const totalSales = filteredOrders.reduce(
    (sum, order) => sum + Number(order.sales || 0),
    0
  );

  const totalUnits = filteredOrders.reduce(
    (sum, order) => sum + Number(order.quantity || 0),
    0
  );

  const totalCustomers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  // ORDER STATUS
  const statusData = [
    "Completed",
    "Processing",
    "Pending",
    "Cancelled"
  ].map((name) => ({
    name,
    value: filteredOrders.filter(
      (order) => order.status === name
    ).length
  }));

  // MONTHLY ANALYTICS
  const chartData = useMemo(() => {
    const grouped = {};

    filteredOrders.forEach((order) => {
      const date = new Date(order.date + "T00:00:00");

      if (Number.isNaN(date.getTime())) return;

      const key = `${date.getFullYear()}-${date.getMonth()}`;

      if (!grouped[key]) {
        grouped[key] = {
          month: date.toLocaleDateString("en-IN", {
            month: "short",
            year: "2-digit"
          }),
          revenue: 0,
          sales: 0,
          orders: 0
        };
      }

      grouped[key].revenue += Number(order.amount || 0);
      grouped[key].sales += Number(order.sales || 0);
      grouped[key].orders += 1;
    });

    return Object.keys(grouped)
      .sort((a, b) => {
        const [yearA, monthA] = a.split("-").map(Number);
        const [yearB, monthB] = b.split("-").map(Number);

        return yearA - yearB || monthA - monthB;
      })
      .map((key) => grouped[key]);
  }, [filteredOrders]);

  // RECENT ORDERS
  const recentOrders = [...filteredOrders].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  // PRODUCT SUMMARY
  const products = useMemo(() => {
    const grouped = {};

    filteredOrders.forEach((order) => {
      const name = order.product || "Unnamed Product";

      if (!grouped[name]) {
        grouped[name] = {
          name,
          category: order.category || "—",
          quantity: 0,
          revenue: 0,
          orders: 0
        };
      }

      grouped[name].quantity += Number(order.quantity || 0);
      grouped[name].revenue += Number(order.amount || 0);
      grouped[name].orders += 1;
    });

    return Object.values(grouped).sort(
      (a, b) => b.revenue - a.revenue
    );
  }, [filteredOrders]);

  // CUSTOMER SUMMARY
  const customers = useMemo(() => {
    const grouped = {};

    filteredOrders.forEach((order) => {
      const name = order.customer || "Unknown Customer";

      if (!grouped[name]) {
        grouped[name] = {
          name,
          email: order.email || "—",
          orders: 0,
          spent: 0,
          lastOrder: order.date
        };
      }

      grouped[name].orders += 1;
      grouped[name].spent += Number(order.amount || 0);

      if (order.date > grouped[name].lastOrder) {
        grouped[name].lastOrder = order.date;
      }
    });

    return Object.values(grouped).sort(
      (a, b) => b.spent - a.spent
    );
  }, [filteredOrders]);

  // DEMO PAYMENT RECORDS
  const payments = filteredOrders.map((order) => ({
    id: `PAY-${String(order.id).replace("ORD-", "")}`,
    orderId: order.id,
    customer: order.customer,
    date: order.date,
    amount: Number(order.amount || 0),
    paymentStatus:
      order.status === "Completed"
        ? "Paid"
        : order.status === "Cancelled"
          ? "Refunded"
          : "Pending"
  }));

  const paidPayments = payments.filter(
    (payment) => payment.paymentStatus === "Paid"
  );

  const pendingPayments = payments.filter(
    (payment) => payment.paymentStatus === "Pending"
  );

  const refundedPayments = payments.filter(
    (payment) => payment.paymentStatus === "Refunded"
  );

  // RESET FILTERS
  const resetFilters = () => {
    setStartDate("2026-01-01");
    setEndDate("2026-12-31");
    setCategory("All");
    setStatus("All");
    setSearch("");
  };

  // SHARED FILTERS
  const renderFilters = () => (
    <section className="filter-section">
      <div className="filter-heading">
        <FilterAltOutlined />
        <span>Filters</span>
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label>Start Date</label>
          <input
            type="date"
            value={startDate}
            max={endDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>End Date</label>
          <input
            type="date"
            value={endDate}
            min={startDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Order Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Processing">Processing</option>
            <option value="Pending">Pending</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        <button
          className="reset-filter-button"
          onClick={resetFilters}
        >
          <RestartAlt />
          Reset
        </button>
      </div>
    </section>
  );

  // OVERVIEW PAGE
  const renderOverview = () => (
    <>
      <section className="stats-grid">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change="+12.8%"
          positive
          icon={<AttachMoney />}
          color="purple"
          subtitle="Compared to last year"
        />

        <StatCard
          title="Total Sales"
          value={totalSales.toLocaleString("en-IN")}
          change="+8.4%"
          positive
          icon={<ShoppingCartOutlined />}
          color="blue"
          subtitle="Compared to last year"
        />

        <StatCard
          title="Total Orders"
          value={filteredOrders.length}
          change="+5.6%"
          positive
          icon={<Inventory2Outlined />}
          color="orange"
          subtitle="Compared to last year"
        />

        <StatCard
          title="Total Customers"
          value={totalCustomers}
          change="+10.2%"
          positive
          icon={<Group />}
          color="green"
          subtitle="Compared to last year"
        />
      </section>

      {renderFilters()}

      <section className="charts-grid">
        <div className="chart-card sales-chart-card">
          <div className="section-heading">
            <div>
              <h2>Sales Overview</h2>
              <p>Revenue and sales performance</p>
            </div>
          </div>
          <SalesTrend data={chartData} />
        </div>

        <div className="chart-card status-chart-card">
          <div className="section-heading">
            <div>
              <h2>Order Status</h2>
              <p>Distribution of your orders</p>
            </div>
          </div>
          <OrderStatusChart data={statusData} />
        </div>
      </section>

      <section className="chart-card orders-section">
        <div className="section-heading orders-heading">
          <div>
            <h2>Recent Orders</h2>
            <p>Track your latest customer orders</p>
          </div>
          <span className="order-count">
            {filteredOrders.length} Orders
          </span>
        </div>

        <OrdersTable orders={recentOrders.slice(0, 10)} />
      </section>
    </>
  );

  // ORDERS PAGE
  const renderOrders = () => (
    <>
      {renderFilters()}

      <section className="chart-card page-table-card">
        <div className="section-heading">
          <div>
            <h2>All Orders</h2>
            <p>Manage and track customer orders</p>
          </div>
          <span className="order-count">
            {filteredOrders.length} Orders
          </span>
        </div>

        <OrdersTable orders={recentOrders} />
      </section>
    </>
  );

  // PRODUCTS PAGE
  const renderProducts = () => (
    <>
      <section className="stats-grid">
        <StatCard
          title="Total Products"
          value={products.length}
          change="Live"
          positive
          icon={<Inventory2Outlined />}
          color="purple"
          subtitle="Products in orders"
        />

        <StatCard
          title="Units Sold"
          value={totalUnits}
          change="Live"
          positive
          icon={<ShoppingCartOutlined />}
          color="blue"
          subtitle="Total quantity sold"
        />

        <StatCard
          title="Product Revenue"
          value={formatCurrency(totalRevenue)}
          change="Live"
          positive
          icon={<AttachMoney />}
          color="green"
          subtitle="Revenue from orders"
        />

        <StatCard
          title="Categories"
          value={new Set(products.map((p) => p.category)).size}
          change="Live"
          positive
          icon={<Group />}
          color="orange"
          subtitle="Categories represented"
        />
      </section>

      {renderFilters()}

      <section className="chart-card page-table-card">
        <div className="section-heading">
          <div>
            <h2>Product Performance</h2>
            <p>Product-wise quantity and revenue</p>
          </div>
          <span className="order-count">
            {products.length} Products
          </span>
        </div>

        <DataTable
          columns={[
            { label: "PRODUCT", key: "name" },
            { label: "CATEGORY", key: "category" },
            { label: "UNITS SOLD", key: "quantity" },
            { label: "ORDERS", key: "orders" },
            {
              label: "REVENUE",
              render: (row) => formatCurrency(row.revenue)
            }
          ]}
          rows={products}
          emptyMessage="No products found."
        />
      </section>
    </>
  );

  // PAYMENTS PAGE
  const renderPayments = () => (
    <>
      <section className="stats-grid">
        <StatCard
          title="Total Transactions"
          value={payments.length}
          change="Live"
          positive
          icon={<AttachMoney />}
          color="purple"
          subtitle="Filtered transactions"
        />

        <StatCard
          title="Paid Transactions"
          value={paidPayments.length}
          change="Live"
          positive
          icon={<ShoppingCartOutlined />}
          color="green"
          subtitle="Completed orders"
        />

        <StatCard
          title="Pending Transactions"
          value={pendingPayments.length}
          change="Live"
          positive
          icon={<CalendarMonth />}
          color="orange"
          subtitle="Processing or pending orders"
        />

        <StatCard
          title="Refunded Transactions"
          value={refundedPayments.length}
          change="Live"
          positive
          icon={<RestartAlt />}
          color="blue"
          subtitle="Cancelled orders"
        />
      </section>

      {renderFilters()}

      <section className="chart-card page-table-card">
        <div className="section-heading">
          <div>
            <h2>Payment Transactions</h2>
            <p>Payment records associated with your orders</p>
          </div>

          <span className="order-count">
            {payments.length} Transactions
          </span>
        </div>

        <DataTable
          columns={[
            { label: "PAYMENT ID", key: "id" },
            { label: "ORDER ID", key: "orderId" },
            { label: "CUSTOMER", key: "customer" },
            {
              label: "DATE",
              render: (row) => formatDate(row.date)
            },
            {
              label: "AMOUNT",
              render: (row) => formatCurrency(row.amount)
            },
            {
              label: "PAYMENT STATUS",
              render: (row) => (
                <StatusBadge status={row.paymentStatus} />
              )
            }
          ]}
          rows={payments}
          emptyMessage="No payment transactions found."
        />

        <p className="data-note">
          Demo payment records. Payment statuses are inferred from
          order statuses because the current orders data does not
          contain separate payment information.
        </p>
      </section>
    </>
  );

  // CUSTOMERS PAGE
  const renderCustomers = () => (
    <>
      <section className="stats-grid">
        <StatCard
          title="Total Customers"
          value={customers.length}
          change="Live"
          positive
          icon={<Group />}
          color="purple"
          subtitle="Unique customers"
        />

        <StatCard
          title="Customer Revenue"
          value={formatCurrency(totalRevenue)}
          change="Live"
          positive
          icon={<AttachMoney />}
          color="green"
          subtitle="Combined spending"
        />

        <StatCard
          title="Total Orders"
          value={filteredOrders.length}
          change="Live"
          positive
          icon={<ShoppingCartOutlined />}
          color="blue"
          subtitle="Orders in selected period"
        />

        <StatCard
          title="Units Purchased"
          value={totalUnits}
          change="Live"
          positive
          icon={<Inventory2Outlined />}
          color="orange"
          subtitle="Total quantity purchased"
        />
      </section>

      {renderFilters()}

      <section className="chart-card page-table-card">
        <div className="section-heading">
          <div>
            <h2>Customer Directory</h2>
            <p>Customer purchase activity and order history</p>
          </div>
          <span className="order-count">
            {customers.length} Customers
          </span>
        </div>

        <DataTable
          columns={[
            { label: "CUSTOMER", key: "name" },
            { label: "EMAIL", key: "email" },
            { label: "TOTAL ORDERS", key: "orders" },
            {
              label: "TOTAL SPENT",
              render: (row) => formatCurrency(row.spent)
            },
            {
              label: "LAST ORDER",
              render: (row) => formatDate(row.lastOrder)
            }
          ]}
          rows={customers}
          emptyMessage="No customers found."
        />
      </section>
    </>
  );

  // ANALYTICS PAGE
  const renderAnalytics = () => (
    <>
      {renderFilters()}

      <section className="stats-grid">
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          change="Live"
          positive
          icon={<AttachMoney />}
          color="purple"
          subtitle="Selected period"
        />

        <StatCard
          title="Total Sales"
          value={totalSales.toLocaleString("en-IN")}
          change="Live"
          positive
          icon={<ShoppingCartOutlined />}
          color="blue"
          subtitle="Selected period"
        />

        <StatCard
          title="Total Orders"
          value={filteredOrders.length}
          change="Live"
          positive
          icon={<Inventory2Outlined />}
          color="orange"
          subtitle="Selected period"
        />

        <StatCard
          title="Total Customers"
          value={totalCustomers}
          change="Live"
          positive
          icon={<Group />}
          color="green"
          subtitle="Selected period"
        />
      </section>

      <section className="charts-grid">
        <div className="chart-card sales-chart-card">
          <div className="section-heading">
            <div>
              <h2>Revenue &amp; Sales Analysis</h2>
              <p>Monthly performance for the selected period</p>
            </div>
          </div>

          <SalesTrend data={chartData} />
        </div>

        <div className="chart-card status-chart-card">
          <div className="section-heading">
            <div>
              <h2>Order Status Analysis</h2>
              <p>Order distribution by status</p>
            </div>
          </div>

          <OrderStatusChart data={statusData} />
        </div>
      </section>

      <section className="chart-card page-table-card">
        <div className="section-heading">
          <div>
            <h2>Monthly Performance</h2>
            <p>Revenue, sales and order totals by month</p>
          </div>
        </div>

        <DataTable
          columns={[
            { label: "MONTH", key: "month" },
            {
              label: "REVENUE",
              render: (row) => formatCurrency(row.revenue)
            },
            {
              label: "SALES",
              render: (row) =>
                Number(row.sales).toLocaleString("en-IN")
            },
            { label: "ORDERS", key: "orders" }
          ]}
          rows={chartData}
          emptyMessage="No analytics data available."
        />
      </section>
    </>
  );

  const pageContent = {
    Overview: renderOverview,
    Orders: renderOrders,
    Products: renderProducts,
    Payments: renderPayments,
    Customers: renderCustomers,
    Analytics: renderAnalytics
  };

  const descriptions = {
    Overview: "Here's what's happening with your store today.",
    Orders: "View, search and manage customer orders.",
    Products: "Monitor products, quantities and revenue.",
    Payments: "Track payment records and transaction amounts.",
    Customers: "Understand your customers and purchase activity.",
    Analytics: "Explore your store's sales and order performance."
  };

  return (
    <div className="app-container">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          search={search}
          setSearch={setSearch}
        />

        <div className="dashboard-content">
          <section className="welcome-section">
            <div>
              <h1>
                {activePage === "Overview"
                  ? "Dashboard Overview"
                  : activePage}
              </h1>
              <p>{descriptions[activePage]}</p>
            </div>

            <div className="welcome-date">
              <CalendarMonth />
              <span>
                {formatDate(startDate)} – {formatDate(endDate)}
              </span>
            </div>
          </section>

          {pageContent[activePage]()}
          
          <footer className="dashboard-footer">
            <p>© 2026 ORDERLY. All rights reserved.</p>
            <p>Order Management Dashboard</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
