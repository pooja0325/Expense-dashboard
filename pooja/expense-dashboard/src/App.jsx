import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = () => {
    if (!title || !amount) return;
    setTransactions([
      ...transactions,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        type,
        date: new Date().toLocaleDateString(),
      },
    ]);
    setTitle("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const income = transactions.filter(t => t.type==="Income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type==="Expense").reduce((a,b)=>a+b.amount,0);
  const balance = income - expense;

  const filtered = transactions.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>💰 Expense Analytics Dashboard</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="cards">
        <div className="card"><h3>Income</h3><p>₹{income}</p></div>
        <div className="card"><h3>Expense</h3><p>₹{expense}</p></div>
        <div className="card"><h3>Balance</h3><p>₹{balance}</p></div>
      </div>

      <div className="form">
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input type="number" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option>Expense</option>
          <option>Income</option>
        </select>
        <button onClick={addTransaction}>Add</button>
      </div>

      <input
        className="search"
        placeholder="Search transaction"
        value={search}
        onChange={e=>setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr><th>Date</th><th>Title</th><th>Amount</th><th>Type</th><th>Action</th></tr>
        </thead>
        <tbody>
          {filtered.map(t => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>{t.title}</td>
              <td>₹{t.amount}</td>
              <td>{t.type}</td>
              <td><button onClick={()=>deleteTransaction(t.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
