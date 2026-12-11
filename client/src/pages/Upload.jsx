import { useState } from "react";

import api from "../api/axios";

import { toast }
from "react-toastify";

import Sidebar
from "../components/Sidebar";

import TransactionTable
from "../components/TransactionsTable";

import "../styles/Upload.css";

function Upload() {

  const [file, setFile] =
    useState(null);

  const [transactions,
    setTransactions] =
    useState([]);

  // HANDLE PDF UPLOAD

  const handleUpload =
    async () => {

      if (!file) {

        toast.error(
          "Please select a PDF"
        );

        return;
      }

      const formData =
        new FormData();

      formData.append(
        "pdf",
        file
      );

      try {

        const response =
          await api.post(
            "/upload",
            formData,
            {
              headers: {
                "Content-Type":
                  "multipart/form-data",
              },
            }
          );

        console.log(
          response.data
        );

        setTransactions(
          response.data.transactions
        );

        toast.success(
          "PDF parsed successfully!"
        );

      } catch (error) {

        console.error(
          "Upload error:",
          error
        );

        toast.error(
          "Failed to parse PDF"
        );
      }
    };

  // SAVE TRANSACTIONS

  const handleSaveTransactions =
    async () => {

      try {

        const finalTransactions =
          transactions.map(
            (txn) => ({

              ...txn,

              category:
                txn.category ===
                "Custom"
                  ? txn.customCategory
                  : txn.category

            })
          );

        const response =
          await api.post(
            "/api/transactions/save",
            {

              user_id:
                localStorage.getItem(
                  "user_id"
                ),

              transactions:
                finalTransactions

            }
          );

        console.log(
          response.data
        );

        toast.success(
          "Transactions saved successfully!"
        );

      } catch (error) {

        console.error(
          "Save transactions error:",
          error
        );

        toast.error(
          "Failed to save transactions"
        );
      }
    };

  return (

    <>
      <Sidebar />

      <div className="main-content">

        <div className="upload-page">

          {/* UPLOAD SECTION */}

          <div className="upload-container">

            <h1>
              Upload Bank Statement
            </h1>

            <div className="upload-box">

              <h2>
                Drag & Drop Your PDF
              </h2>

              <p>
                Upload bank statements
                to automatically extract
                transactions.
              </p>

              <input
                type="file"
                accept=".pdf"
                onChange={(e) =>
                  setFile(
                    e.target.files[0]
                  )
                }
              />

              {
                file && (

                  <p className="selected-file">

                    Selected:
                    {" "}
                    {file.name}

                  </p>

                )
              }

              <button
                className="upload-btn"
                onClick={handleUpload}
              >
                Upload PDF
              </button>

            </div>

          </div>

          {/* TRANSACTIONS SECTION */}

          {
            transactions.length > 0 && (

              <div className="parsed-section">

                <h2>
                   Transactions 
                </h2>

                <TransactionTable
                  transactions={
                    transactions
                  }
                  setTransactions={
                    setTransactions
                  }
                />

                <button
                  className="save-btn"
                  onClick={
                    handleSaveTransactions
                  }
                >
                  Save Transactions
                </button>

              </div>

            )
          }

        </div>

      </div>

    </>
  );
}

export default Upload;