
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  selectFilteredProducts,
  selectProductStatus,
  selectProductError,
  setCategory,
  setSort,
  setSearch,
} from "../slices/products";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const categories = [
  { value: "all", label: "All pieces" },
  { value: "men's clothing", label: "Menswear" },
  { value: "women's clothing", label: "Womenswear" },
  { value: "jewelery", label: "Accessories" },
  { value: "electronics", label: "Essentials" },
];

export default function Home() {
  const dispatch = useDispatch();

  const products = useSelector(selectFilteredProducts);
  const status = useSelector(selectProductStatus);
  const error = useSelector(selectProductError);

  const { category, search, sort } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <div className="page-shell">
      <Navbar
        searchValue={search}
        onSearch={(value) => dispatch(setSearch(value))}
      />

      <main className="page-content">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">
              THE NEW SEASON / 2026
            </span>

            <h1>
              Style is a way
              <br />
              to <em>say who you are.</em>
            </h1>

            <p>
              Discover considered pieces for every version of you.
            </p>

            <a href="#collection" className="hero-cta">
              Explore the collection <span>↗</span>
            </a>
          </div>

          <div className="hero-art">
            <div className="hero-circle"></div>
            <div className="hero-caption">
              NEW
              <br />
              PERSPECTIVES
            </div>
            <div className="hero-number">01 / 04</div>
          </div>
        </section>

        <section id="collection" className="collection-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Explore the collection</h2>
            </div>

            <span className="muted">
              {products.length} pieces
            </span>
          </div>

          <div className="filters">
            <div className="category-tabs">
              {categories.map((item) => (
                <button
                  key={item.value}
                  className={
                    category === item.value ? "active" : ""
                  }
                  onClick={() =>
                    dispatch(setCategory(item.value))
                  }
                >
                  {item.label}
                </button>
              ))}
            </div>

            <select
              value={sort}
              onChange={(e) =>
                dispatch(setSort(e.target.value))
              }
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">
                Price: low to high
              </option>
              <option value="price-high">
                Price: high to low
              </option>
              <option value="rating">Top rated</option>
            </select>
          </div>

          {status === "loading" && <Loader />}

          {status === "failed" && (
            <div className="state-panel">
              <h3>We couldn't load the collection.</h3>
              <p>{error}</p>

              <button
                className="primary-button"
                onClick={() => dispatch(fetchProducts())}
              >
                Try again
              </button>
            </div>
          )}

          {status === "succeeded" && products.length === 0 && (
            <div className="state-panel">
              <h3>No pieces found</h3>
              <p>Try another search or category.</p>

              <button
                className="secondary-button"
                onClick={() => {
                  dispatch(setSearch(""));
                  dispatch(setCategory("all"));
                }}
              >
                Clear filters
              </button>
            </div>
          )}

          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
