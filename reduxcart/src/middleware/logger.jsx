
const logger = () => (next) => (action) => {
  if (import.meta.env.DEV) {
    console.info("[LUXORA action]", action.type);
  }

  const result = next(action);

  return result;
};

export default logger;
