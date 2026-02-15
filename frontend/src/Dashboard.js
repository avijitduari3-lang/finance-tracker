import React, { useEffect, useState } from "react";

function Dashboard() {

  const [transactions, setTransactions] = useState([]);

  // Fetch from /all (your backend route)
  const fetchTransactions = async () => {
    try {
      const res = await fetch("http://localhost:5000/all");
      const data = await res.json();
      setTransactions(data);
    } catch (error) {
      console.log(error);
    }
  };

  // Delete transaction
  const deleteTransaction = async (id) => {
    try {

      await fetch(`http://localhost:5000/delete/${id}`, {
        method: "DELETE"
      });

      // Update UI
      setTransactions(
        transactions.filter((t) => t._id !== id)
      );

    } catch (error) {
      console.log(error);
    }
  };

  // Load when page opens
  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h1>Welcome to Finance Dashboard</h1>

      <h2>Transactions</h2>

      {transactions.length === 0 ? (
        <p>No transactions</p>
      ) : (
        transactions.map((t) => (
          <div key={t._id} style={{ marginBottom: "10px" }}>

            ₹{t.amount} | {t.category} | {t.type} | {t.date}

            <button
              onClick={() => deleteTransaction(t._id)}
              style={{
                marginLeft: "10px",
                backgroundColor: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>

          </div>
        ))
      )}

    </div>
  );
}

export default Dashboard;