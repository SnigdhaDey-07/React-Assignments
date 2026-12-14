
const STORAGE_KEY = "attendix-state";

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : undefined;
  } catch {
    return undefined;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        students: state.students,
        attendance: state.attendance,
        filters: state.filters,
        subjects: state.subjects,
      })
    );
  } catch (error) {
    console.error("Persistence error:", error);
  }
}
