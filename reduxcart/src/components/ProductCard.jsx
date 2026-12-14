
import { Link } from "react-router-dom";
import { ShoppingBag, Star } from "lucide-react";
import { useDispatch } from "react-redux";

import { addToCart } from "../slices/cart";
import { formatINR } from "../utils/currency";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <article className="product-card">
      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />

        <span className="image-tag">CURATED</span>
      </Link>

      <div className="product-info">
        <div className="product-category">
          {product.category}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="product-bottom">
          <strong>{formatINR(product.price)}</strong>

          <span className="rating">
            <Star size={13} fill="currentColor" />
            {product.rating?.rate ?? "—"}
          </span>
        </div>

        <button
          className="add-button"
          onClick={() => dispatch(addToCart(product))}
        >
          <ShoppingBag size={15} />
          Add to bag
        </button>
      </div>
    </article>
  );
}
