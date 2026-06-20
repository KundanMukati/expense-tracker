import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: +amount,
    };

    setTransactions([...transactions, newTransaction]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((item) => item.id !== id));
  };

  const amounts = transactions.map((item) => item.amount);

  const balance = amounts.reduce((acc, item) => acc + item, 0);

  const income = amounts
    .filter((item) => item > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((item) => item < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="balance">
        <h2>Balance</h2>
        <h3>₹{balance}</h3>
      </div>

      <div className="summary">
        <div className="income">
          <h4>Income</h4>
          <p>₹{income}</p>
        </div>

        <div className="expense">
          <h4>Expense</h4>
          <p>₹{Math.abs(expense)}</p>
        </div>
      </div>

      <h3>Add Transaction</h3>

      <form onSubmit={addTransaction}>
        <input
          type="text"
          placeholder="Enter Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount (+Income, -Expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button>Add Transaction</button>
      </form>

      <h3>Transaction History</h3>

      <ul>
        {transactions.map((item) => (
          <li
            key={item.id}
            className={item.amount > 0 ? "plus" : "minus"}
          >
            {item.text}
            <span>₹{item.amount}</span>

            <button
              className="delete-btn"
              onClick={() => deleteTransaction(item.id)}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;