
function Navbar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon">✿</span>
        <h2>Expense Tracker</h2>
      </div>

      <p className="nav-heading">MENU</p>

      <nav className="nav-menu">
        <a href="#dashboard" className="nav-link">
          <span>⌂</span> Dashboard
        </a>

        <a href="#transactions" className="nav-link">
          <span>♡</span> Transactions
        </a>

        <a href="#analytics" className="nav-link">
          <span>◷</span> Analytics
        </a>

        <a href="#add-transaction" className="nav-link">
          <span>＋</span> Add Transaction
        </a>
      </nav>

      <div className="sidebar-footer">
        <span>♡</span>
        <p>Make every penny count!</p>
      </div>
    </aside>
  );
}

export default Navbar;
