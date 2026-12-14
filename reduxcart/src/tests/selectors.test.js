
import { describe, it, expect } from "vitest";

import {
  selectDiscount,
  selectTax,
  selectTotal,
} from "../slices/cart";

describe("cart totals", () => {
  it("applies the offer at the threshold and calculates tax", () => {
    const state = {
      cart: {
        items: [
          {
            id: 1,
            price: 200,
            quantity: 1,
          },
        ],
      },
    };

    expect(selectDiscount(state)).toBe(20);
    expect(selectTax(state)).toBe(9);
    expect(selectTotal(state)).toBe(189);
  });
});
