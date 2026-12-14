
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { CheckCircle2 } from "lucide-react";

import Navbar from "../components/Navbar";

export default function OrderSuccess() {
  const order = useSelector(
    (state) => state.orders.latestOrder
  );

  return (
    <div className="page-shell">
      <Navbar />

      <main className="success-wrap">
        <div className="success-card">
          <div className="success-icon">
            <CheckCircle2 size={34} />
          </div>

          <span className="eyebrow">ORDER PLACED</span>

          <h1>Consider it yours.</h1>

          <p>
            Your order has been confirmed. Thank you for
            choosing LUXORA.
          </p>

          {order && (
            <div className="order-reference">
              Order reference
              <strong>{order.id}</strong>
            </div>
          )}

          <div className="success-actions">
            <Link to="/orders" className="primary-button">
              View my orders
            </Link>

            <Link to="/shop" className="secondary-button">
              Continue shopping
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
