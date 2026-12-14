
export const exportToCSV = (transactions) => {
  if (transactions.length === 0) {
    alert('No transactions available to export.');
    return;
  }

  const headers = [
    'Description',
    'Type',
    'Category',
    'Amount',
    'Date'
  ];

  const rows = transactions.map((item) => [
    item.title,
    item.type,
    item.category,
    item.amount,
    item.date
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row.map((value) =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(',')
    )
    .join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], {
    type: 'text/csv;charset=utf-8;'
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'expense-tracker.csv';
  link.click();

  URL.revokeObjectURL(url);
};
