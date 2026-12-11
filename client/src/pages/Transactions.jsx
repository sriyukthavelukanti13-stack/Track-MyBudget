import { useEffect, useState } from "react";

import api from "../api/axios";

import Sidebar
  from "../components/Sidebar";
import TransactionsTable
  from "../components/TransactionsTable";

function Transactions() {

  const [transactions, setTransactions] =
    useState([]);

  useEffect(() => {

    fetchTransactions();

  }, []);

  const fetchTransactions = async () => {

    try {

      const userId =
        localStorage.getItem("user_id");

      const response = await api.get(
        `/api/transactions/${userId}`
      );
      console.log(response.data);

      setTransactions(
        response.data.transactions
      );

    } catch (error) {

      console.error(
        "Fetch transactions error:",
        error
      );

    }
  };

  return (
    <>
      <Sidebar />

      <div className="main-content">

        {<div>

          <h1>Transactions</h1>

          <TransactionsTable
            transactions={transactions}
            setTransactions={setTransactions}
          />

        </div>}

      </div>
    </>
  );
}

export default Transactions;