
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, ShoppingBag, Star } from "lucide-react";

import {
  fetchProducts,
  selectProductById,
  selectProductStatus,
} from "../slices/products";

import { addToCart } from "../slices/cart";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  const status = useSelector(selectProductStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  if (!product && status === "loading") {
    return (
      <div className="page-shell">
        <Navbar />
        <Loader />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-shell">
        <Navbar />
        <div className="state-panel">
          <h2>Piece not found</h2>
          <Link to="/shop">Back to shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Navbar />

      <main className="page-content detail-page">
        <Link to="/shop" className="back-link">
          <ArrowLeft size={16} />
          Back to collection
        </Link>

        <div className="detail-layout">
          <div className="detail-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="detail-copy">
            <span className="eyebrow">
              {product.category}
            </span>

            <h1>{product.title}</h1>

            <div className="detail-rating">
              <Star size={15} fill="currentColor" />
              {product.rating?.rate} / 5 ·{" "}
              {product.rating?.count} reviews
            </div>

            <div className="detail-price">
              ${product.price.toFixed(2)}
            </div>

            <p>{product.description}</p>

            <button
              className="primary-button"
              onClick={() => dispatch(addToCart(product))}
            >
              <ShoppingBag size={17} />
              Add to bag
            </button>

            <div className="detail-promise">
              Complimentary delivery on orders over $150 ·
              Easy returns
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
