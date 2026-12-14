
import { describe, it, expect } from "vitest";

import reducer, {
  setCategory,
  setSearch,
  setSort,
  selectFilteredProducts,
} from "../slices/products";

describe("products reducer and filtering selector", () => {
  it("updates filters", () => {
    let state = reducer(
      undefined,
      setCategory("jewelery")
    );

    state = reducer(state, setSearch("ring"));
    state = reducer(state, setSort("price-low"));

    expect(state.category).toBe("jewelery");
    expect(state.search).toBe("ring");
    expect(state.sort).toBe("price-low");
  });

  it("filters and sorts normalized product data", () => {
    const state = {
      products: {
        ids: [1, 2],
        entities: {
          1: {
            id: 1,
            title: "Silver ring",
            description: "A ring",
            category: "jewelery",
            price: 30,
            rating: { rate: 4 },
          },

          2: {
            id: 2,
            title: "Gold ring",
            description: "A ring",
            category: "jewelery",
            price: 10,
            rating: { rate: 5 },
          },
        },

        category: "jewelery",
        search: "ring",
        sort: "price-low",
        status: "succeeded",
        error: null,
      },
    };

    expect(
      selectFilteredProducts(state).map((p) => p.id)
    ).toEqual([2, 1]);
  });
});
