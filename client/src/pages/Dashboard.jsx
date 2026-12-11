import { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import Sidebar
from "../components/Sidebar";
import api from "../api/axios";
import ExpensePieChart
  from "../components/ExpensePieChart";
import SummaryCard
  from "../components/SummaryCard";
import RecentTransactionCard
  from "../components/RecentTransactionCard";
import BudgetUsageChart
  from "../components/BudgetUsageCharts";

import BudgetComparisonChart
  from "../components/BudgetComparisionChart";
import InsightsPanel from "../components/InsightsPanel";
function Dashboard() {

  const [transactions, setTransactions] =
    useState([]);

  useEffect(() => {

    fetchTransactions();

  }, []);
const userId =
  localStorage.getItem(
    "user_id"
  );

const [budget, setBudget] =
  useState(() => {

    return (
      Number(
        localStorage.getItem(
          `budget_${userId}`
        )
      ) || 3000
    );
  });
  const fetchTransactions = async () => {

    try {

     const userId =
  localStorage.getItem("user_id");

const response = await api.get(
  `/api/transactions/${userId}`
);

      setTransactions(
        response.data.transactions
      );

    } catch (error) {

      console.error(
        "Dashboard fetch error:",
        error
      );

    }
  };
  const handleBudgetSave =
  () => {

    localStorage.setItem(
      `budget_${userId}`,
      budget
    );

    toast.success(
      "Budget updated!"
    );
  };
  // TOTAL EXPENSES
  const totalExpenses =
    transactions
      .filter(
        (txn) => txn.type === "DEBIT"
      )
      .reduce(
        (sum, txn) =>
          sum + Number(txn.amount),
        0
      );

  // TOTAL INCOME
  const totalIncome =
    transactions
      .filter(
        (txn) => txn.type === "CREDIT"
      )
      .reduce(
        (sum, txn) =>
          sum + Number(txn.amount),
        0
      );

  return (
    <>
  <Sidebar />

  <div className="main-content">
      <h1>Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >

        <SummaryCard
          title="Total Expenses"
          value={`₹${totalExpenses}`}
        />

        <SummaryCard
          title="Total Income"
          value={`₹${totalIncome}`}
        />

      </div>
       
      <h2>Recent Transactions</h2>

      {
        transactions
          .slice(0, 5)
          .map((txn, index) => (

            <RecentTransactionCard
              key={index}
              txn={txn}
            />

          ))
      }
      <div className="budget-box">

  <h3>
    Monthly Budget
  </h3>

  <div className="budget-controls">

    <input
      type="number"
      value={budget}
      onChange={(e) =>
        setBudget(
          e.target.value
        )
      }
    />

    <button
      onClick={handleBudgetSave}
    >
      Save
    </button>

  </div>

</div>
      <div className="charts-grid">

  <div className="chart-card">

    <ExpensePieChart
      transactions={transactions}
    />

  </div>

  <div className="chart-card">

    <BudgetUsageChart
      transactions={transactions}
      budget={budget}
    />

  </div>

</div>

<div className="large-chart-card">

  <BudgetComparisonChart
    transactions={transactions}
    budget={budget}
  />

</div>
   <InsightsPanel
  transactions={transactions}
  budget={budget}
/>
  </div>
</>

  
  );
}

export default Dashboard;