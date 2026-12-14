
export const loggerMiddleware = () => (next) => (action) => {
  if (import.meta.env.DEV) {
    console.log("Attendix Action:", action.type);
  }

  return next(action);
};
