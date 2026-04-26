// Expense Tracker — App.jsx
// CSCI 215 Final Project

const { useState, useEffect } = React;

function App() {

  // Load saved expenses from localStorage when the page first loads
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [description, setDescription] = useState("");  // what the user typed for description
  const [amount, setAmount]           = useState("");   // what the user typed for amount
  const [error, setError]             = useState("");   // error message to show the user

  // Save expenses to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Runs when the form is submitted
  const handleAddExpense = (event) => {
    event.preventDefault(); // stops the page from refreshing

    if (description.trim() === "") {
      setError("Please enter a description.");
      return;
    }
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Please enter a valid amount greater than 0.");
      return;
    }

    setError("");

    const newExpense = {
      id: Date.now(),
      description: description.trim(),
      amount: parsedAmount,
    };

    // Add the new expense to the list
    setExpenses([...expenses, newExpense]);
    setDescription("");
    setAmount("");
  };

  // Removes an expense by its id
  const handleDelete = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  // Add up all the amounts and round to 2 decimal places
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0).toFixed(2);

  return (
    <div className="app-shell">

      {/* Top bar with the app title and running total */}
      <header className="topbar">
        <div className="topbar-brand">
          <span className="topbar-icon">💸</span>
          <span className="topbar-title">Expense Tracker</span>
        </div>
        {expenses.length > 0 && (
          <div className="topbar-total">
            Total: <strong>${total}</strong>
          </div>
        )}
      </header>

      {/* Two-column layout: form on the left, list on the right */}
      <main className="main-layout">

        {/* LEFT: form to add a new expense and a summary */}
        <aside className="left-panel">
          <div className="panel-card">
            <h2 className="panel-title">Add New Expense</h2>

            <form onSubmit={handleAddExpense}>
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <input
                  id="description"
                  type="text"
                  placeholder="e.g. Groceries, Netflix, Rent…"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="amount">Amount ($)</label>
                <input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(event.target.value)}
                />
              </div>

              {/* Show the error message only if there is one */}
              {error && <p className="error-msg">{error}</p>}

              <button type="submit" className="btn-add">
                + Add Expense
              </button>
            </form>
          </div>

          {/* Summary card showing total and item count */}
          <div className="panel-card stats-card">
            <h2 className="panel-title">Summary</h2>
            <div className="stat-row">
              <span className="stat-label">Total Expenses</span>
              <span className="stat-value">${total}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Number of Items</span>
              <span className="stat-value">{expenses.length}</span>
            </div>
          </div>
        </aside>

        {/* RIGHT: list of all expenses */}
        <section className="right-panel">
          <div className="panel-card list-card">
            <h2 className="panel-title">
              Expenses
              {expenses.length > 0 && (
                <span className="badge">{expenses.length}</span>
              )}
            </h2>

            {/* Show a placeholder if there are no expenses yet */}
            {expenses.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🧾</span>
                <p>No expenses yet. Add one using the form on the left!</p>
              </div>
            ) : (
              <ul className="expense-list">
                {expenses.map((expense) => (
                  <li key={expense.id} className="expense-item">
                    <div className="expense-info">
                      <span className="expense-desc">{expense.description}</span>
                    </div>
                    <div className="expense-right">
                      <span className="expense-amount">
                        ${expense.amount.toFixed(2)}
                      </span>
                      {/* Delete button for this expense */}
                      <button
                        className="btn-delete"
                        onClick={() => handleDelete(expense.id)}
                        aria-label={`Delete ${expense.description}`}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

      </main>
    </div>
  );
}

// Render the App component into the #root div in index.html
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
