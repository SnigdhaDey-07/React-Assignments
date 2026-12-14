
function TransactionList({ transactions, onDeleteTransaction }) {
  return (
    <section className="transaction-section" id="transactions">
      <div className="section-heading">
        <div>
          <h2>Recent Transactions</h2>
          <p>Your latest income and expenses.</p>
        </div>
      </div>

      <div className="transaction-list">
        {transactions.length === 0 ? (
          <p className="empty-message">No transactions yet. Add your first one!</p>
        ) : (
          transactions.map((item) => (
            <div className="transaction-item" key={item.id}>
              <div className="transaction-info">
                <div className={`transaction-icon ${item.type}`}>
                  {item.type === 'income' ? '↗' : '↘'}
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.category} · {item.date}</p>
                </div>
              </div>

              <div className="transaction-actions">
                <strong className={item.type}>
                  {item.type === 'income' ? '+' : '-'}₹
                  {item.amount.toLocaleString('en-IN')}
                </strong>

                <button
                  className="delete-button"
                  onClick={() => onDeleteTransaction(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default TransactionList;
