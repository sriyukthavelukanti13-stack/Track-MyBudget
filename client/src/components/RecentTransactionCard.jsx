function RecentTransactionCard({ txn }) {

  return (

    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#f8fafc",
      }}
    >

      {/* LEFT SIDE */}
      <div>

        <h3
          style={{
            margin: "0 0 5px 0",
          }}
        >
          {txn.description || "No Description"}
        </h3>

        <p
          style={{
            margin: "0",
            color: "gray",
          }}
        >
          {txn.category || "Uncategorized"}
        </p>

      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          textAlign: "right",
        }}
      >

        <h3
          style={{
            margin: "0 0 5px 0",
            color:
              txn.type === "DEBIT"
                ? "red"
                : "green",
          }}
        >
          ₹{txn.amount}
        </h3>

        <p
          style={{
            margin: "0",
            color: "gray",
          }}
        >
          {txn.transaction_date ||
            txn.date}
        </p>

      </div>

    </div>
  );
}

export default RecentTransactionCard;