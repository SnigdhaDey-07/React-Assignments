
import { configureStore } from "@reduxjs/toolkit";

import students from "../slices/students";
import attendance from "../slices/attendance";
import filters from "../slices/filters";
import subjects from "../slices/subjects";

import { loggerMiddleware } from "../middleware/logger";
import { loadState, saveState } from "../utils/storage";

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    students,
    attendance,
    filters,
    subjects,
  },
  preloadedState: persistedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

store.subscribe(() => {
  saveState(store.getState());
});
