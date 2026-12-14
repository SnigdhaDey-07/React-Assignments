
export function exportCSV(rows, filename = "attendix-attendance-report.csv") {
  if (!rows.length) {
    alert("There are no records to export.");
    return;
  }

  const headers = [
    "Date",
    "Student ID",
    "Student Name",
    "Department",
    "Semester",
    "Subject",
    "Status",
  ];

  const escapeCSV = (value) =>
    `"${String(value ?? "").replaceAll('"', '""')}"`;

  const csv = [
    headers,
    ...rows.map((row) => [
      row.date,
      row.studentId,
      row.studentName,
      row.department,
      row.semester,
      row.subject,
      row.status,
    ]),
  ]
    .map((row) => row.map(escapeCSV).join(","))
    .join("\n");

  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}
