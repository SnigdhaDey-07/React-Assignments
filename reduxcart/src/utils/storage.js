
const safeRead = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const loadCart = () => safeRead("luxora_cart", []);

export const saveCart = (cart) =>
  localStorage.setItem("luxora_cart", JSON.stringify(cart));

export const loadPreferences = () =>
  safeRead("luxora_preferences", {
    category: "all",
    sort: "featured",
  });

export const savePreferences = (preferences) =>
  localStorage.setItem("luxora_preferences", JSON.stringify(preferences));

export const loadSession = () => safeRead("luxora_session", null);

export const saveSession = (session) => {
  if (session) {
    localStorage.setItem("luxora_session", JSON.stringify(session));
  } else {
    localStorage.removeItem("luxora_session");
  }
};

export const loadOrders = () => safeRead("luxora_orders", []);

export const saveOrders = (orders) =>
  localStorage.setItem("luxora_orders", JSON.stringify(orders));
