
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";

const getInitials = (name = "") =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);

const formatDate = (date) =>
  new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

const OrdersTable = ({ orders = [] }) => {
  const handleView = (order) => {
    alert(
      `Order: ${order.id}\nCustomer: ${order.customer}\nProduct: ${order.product}\nAmount: ${formatCurrency(order.amount)}\nStatus: ${order.status}`
    );
  };

  if (!orders.length) {
    return (
      <div className="empty-orders">
        No orders found for the selected filters.
      </div>
    );
  }

  return (
    <div className="orders-table-wrapper">
      <table className="orders-table">
        <thead>
          <tr>
            <th>ORDER ID</th>
            <th>CUSTOMER</th>
            <th>PRODUCT</th>
            <th>CATEGORY</th>
            <th>DATE</th>
            <th>AMOUNT</th>
            <th>STATUS</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td className="order-id">{order.id}</td>

              <td>
                <div className="customer-cell">
                  <div className="customer-avatar">
                    {getInitials(order.customer)}
                  </div>

                  <div className="customer-details">
                    <strong>{order.customer}</strong>
                    <span>{order.email}</span>
                  </div>
                </div>
              </td>

              <td>{order.product}</td>
              <td>{order.category}</td>
              <td>{formatDate(order.date)}</td>
              <td className="amount-cell">
                {formatCurrency(order.amount)}
              </td>

              <td>
                <span
                  className={`status-badge status-${order.status.toLowerCase()}`}
                >
                  <span className="status-indicator" />
                  {order.status}
                </span>
              </td>

              <td>
                <button
                  className="view-order-button"
                  onClick={() => handleView(order)}
                  aria-label={`View ${order.id}`}
                >
                  <VisibilityOutlined />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
