function SummaryCards({ income, expenses, balance }) {
  const cards = [
    {
      title: 'Total Income',
      amount: income,
      icon: '↗',
      className: 'income-card',
      description: 'Money received'
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      icon: '↘',
      className: 'expense-card',
      description: 'Money spent'
    },
    {
      title: 'Total Balance',
      amount: balance,
      icon: '♡',
      className: 'balance-card',
      description: 'Your available balance'
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card, index) => (
        <div
          className={`summary-card ${card.className}`}
          key={card.title}
          style={{ animationDelay: `${index * 0.15}s` }}
        >
          <div className="card-top">
            <span className="card-title">{card.title}</span>
            <span className="card-icon">{card.icon}</span>
          </div>

          <h2>
            ₹{Number(card.amount).toLocaleString('en-IN')}
          </h2>

          <p>{card.description}</p>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;