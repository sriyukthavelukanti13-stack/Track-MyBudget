import { useState } from "react";

import "../styles/TransactionsTable.css";

function TransactionTable({
  transactions,
  setTransactions
}) {

  const [searchTerm, setSearchTerm] =
    useState("");

  const [filterType, setFilterType] =
    useState("ALL");

  const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Education",
    "Other"
  ];

  const handleCategoryChange = (
    index,
    value
  ) => {

    const updatedData =
      [...transactions];

    updatedData[index].category =
      value;

    if (value !== "Custom") {

      updatedData[index]
        .customCategory = "";
    }

    setTransactions(updatedData);
  };

  const filteredTransactions =
    transactions.filter((txn) => {

      const description =
        txn.description || "";

      const matchesSearch =
        description
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesType =
        filterType === "ALL"
        ||
        txn.type === filterType;

      return (
        matchesSearch &&
        matchesType
      );
    });

 const handleDelete =
  async (id, index) => {

    // TEMPORARY FRONTEND ROW

    if (!id) {

      const updatedTransactions =
        transactions.filter(
          (_, i) => i !== index
        );

      setTransactions(
        updatedTransactions
      );

      return;
    }

    // DATABASE ROW

    try {

      await fetch(
        `http://localhost:5000/api/transactions/${id}`,
        {
          method: "DELETE",
        }
      );

      const updatedTransactions =
        transactions.filter(
          (txn) => txn.id !== id
        );

      setTransactions(
        updatedTransactions
      );

    } catch (error) {

      console.error(
        "Delete failed",
        error
      );
    }
  };

  return (

    <div className="table-container">

      {/* SEARCH + FILTER */}

      <div className="table-controls">

        <input
          type="text"
          placeholder="Search description..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
        />

        <select
          value={filterType}
          onChange={(e) =>
            setFilterType(
              e.target.value
            )
          }
        >

          <option value="ALL">
            All
          </option>

          <option value="DEBIT">
            Debit
          </option>

          <option value="CREDIT">
            Credit
          </option>

        </select>

      </div>

      {/* TABLE */}

      <table className="transactions-table">

        <thead>

          <tr>

            <th>Date</th>

            <th>Type</th>

            <th>Amount</th>

            <th>Description</th>

            <th>Category</th>

            <th>Actions</th>

          </tr>

        </thead>

        <tbody>

          {
            filteredTransactions.map(
              (txn, index) => (

              <tr key={index}>

                <td>
                  {txn.date ||txn.transaction_date }
                </td>

                <td
                  className={
                    txn.type === "DEBIT"
                      ? "debit"
                      : "credit"
                  }
                >
                  {txn.type}
                </td>

                <td>
                  ₹{txn.amount}
                </td>

                <td>
                  {txn.description}
                </td>

                <td>

                  <select
                    className="category-select"
                    value={
                      txn.category || ""
                    }
                    onChange={(e) =>
                      handleCategoryChange(
                        index,
                        e.target.value
                      )
                    }
                  >

                    <option value="">
                      Select Category
                    </option>

                    {
                      categories.map(
                        (cat) => (

                        <option
                          key={cat}
                          value={cat}
                        >
                          {cat}
                        </option>

                      ))
                    }

                    <option value="Custom">
                      Custom
                    </option>

                  </select>

                  {
                    txn.category ===
                    "Custom" && (

                      <input
                        type="text"
                        placeholder="Enter category"
                        value={
                          txn.customCategory
                          || ""
                        }
                        onChange={(e) => {

                          const updatedData =
                            [...transactions];

                          updatedData[index]
                            .customCategory =
                            e.target.value;

                          setTransactions(
                            updatedData
                          );
                        }}
                      />

                    )
                  }

                </td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDelete(
                        txn.id,index
                      )
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default TransactionTable;