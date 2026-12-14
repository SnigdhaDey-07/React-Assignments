
import { describe, it, expect } from "vitest";

import reducer, {
  addToCart,
  setQuantity,
  removeFromCart,
  selectSubtotal,
  selectCartCount,
} from "../slices/cart";

const product = {
  id: 1,
  title: "Test piece",
  price: 20,
  category: "test",
};

const rootState = (cart) => ({ cart });

describe("cart reducer and selectors", () => {
  it("adds a product and increments an existing product", () => {
    let state = reducer(undefined, addToCart(product));

    state = reducer(state, addToCart(product));

    expect(state.items[0].quantity).toBe(2);
  });

  it("updates quantity and removes items at zero", () => {
    let state = reducer(
      { items: [{ ...product, quantity: 2 }] },
      setQuantity({ id: 1, quantity: 1 })
    );

    expect(state.items[0].quantity).toBe(1);

    state = reducer(
      state,
      setQuantity({ id: 1, quantity: 0 })
    );

    expect(state.items).toHaveLength(0);
  });

  it("calculates cart count and subtotal", () => {
    const state = {
      items: [{ ...product, quantity: 3 }],
    };

    expect(selectCartCount(rootState(state))).toBe(3);
    expect(selectSubtotal(rootState(state))).toBe(60);
  });

  it("removes a selected item", () => {
    const state = reducer(
      { items: [{ ...product, quantity: 1 }] },
      removeFromCart(1)
    );

    expect(state.items).toHaveLength(0);
  });
});
