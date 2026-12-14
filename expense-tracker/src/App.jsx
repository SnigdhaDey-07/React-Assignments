
import { useEffect, useState } from 'react';

import './App.css';

import Navbar from './components/Navbar.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionList from './components/TransactionList.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import Charts from './components/Charts.jsx';

import { loadTransactions, saveTransactions } from './utils/storage.js';
import { exportToCSV } from './utils/exportCSV.js';

function App() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const handleAddTransaction = (transaction) => {
    setTransactions((prev) => [...prev, transaction]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const currentMonth = new Date().toISOString().slice(0, 7);

  const monthlyTransactions = transactions.filter(
    (item) => item.date.slice(0, 7) === currentMonth
  );

  const income = monthlyTransactions
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0);

  const expenses = monthlyTransactions
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expenses;

  const filteredTransactions = transactions.filter((item) => {
    const categoryMatch =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    const typeMatch =
      selectedType === 'All' ||
      item.type === selectedType;

    return categoryMatch && typeMatch;
  });

  const monthName = new Date().toLocaleString('en-IN', {
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="dashboard-layout" id="dashboard">
      <Navbar />

      <main className="main-content fade-in">
        <header className="dashboard-header">
          <div>
            <p className="welcome-text">WELCOME BACK ✨</p>
            <h1>Your Financial Dashboard</h1>
            <p className="subtitle">
              Here's what's happening with your money today.
            </p>
          </div>

          <div className="profile">
            <div className="profile-avatar">♡</div>
            <div>
              <h4>My Finance</h4>
              <span>Personal Account</span>
            </div>
          </div>
        </header>

        <section className="overview-section">
          <div className="section-heading">
            <div>
              <h2>Monthly Overview</h2>
              <p>Your financial summary at a glance.</p>
            </div>

            <span className="month-label">{monthName}</span>
          </div>

          <SummaryCards
            income={income}
            expenses={expenses}
            balance={balance}
          />
        </section>

        <TransactionForm onAddTransaction={handleAddTransaction} />

        <section className="transaction-section" id="transactions">
          <div className="section-heading">
            <div>
              <h2>Recent Transactions</h2>
              <p>Manage and filter your transactions.</p>
            </div>

            <button
              className="export-button"
              onClick={() => exportToCSV(transactions)}
            >
              ↓ Export CSV
            </button>
          </div>

          <CategoryFilter
            category={selectedCategory}
            setCategory={setSelectedCategory}
            type={selectedType}
            setType={setSelectedType}
          />

          <TransactionList
            transactions={filteredTransactions}
            onDeleteTransaction={handleDeleteTransaction}
          />
        </section>

        <Charts transactions={monthlyTransactions} />

        <section className="welcome-banner">
          <div>
            <h2>A little progress every day! 💜</h2>
            <p>
              Keep tracking your finances and building
              better money habits.
            </p>
          </div>
          <span className="banner-decoration">✿</span>
        </section>
      </main>
    </div>
  );
}

export default App;
