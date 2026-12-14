
import { useState } from 'react';

function TransactionForm({ onAddTransaction }) {
  const [type, setType] = useState('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      alert('Please enter a valid title and amount.');
      return;
    }

    onAddTransaction({
      id: Date.now(),
      type,
      title: title.trim(),
      amount: Number(amount),
      category,
      date
    });

    setTitle('');
    setAmount('');
    setCategory('Food');
  };

  return (
    <section className="form-section" id="add-transaction">
      <div className="section-heading">
        <div>
          <h2>Add Transaction</h2>
          <p>Record your income and expenses.</p>
        </div>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Transaction Type</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            placeholder="e.g. Grocery shopping"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Food</option>
            <option>Shopping</option>
            <option>Transport</option>
            <option>Bills</option>
            <option>Entertainment</option>
            <option>Health</option>
            <option>Salary</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="add-button">
          + Add Transaction
        </button>
      </form>
    </section>
  );
}

export default TransactionForm;
