import "../styles/InsightsPanel.css";

function InsightsPanel({
  transactions,
  budget
}) {

  const debitTransactions =
    transactions.filter(
      (txn) => txn.type === "DEBIT"
    );

  // TOTAL EXPENSE

  const totalExpense =
    debitTransactions.reduce(
      (sum, txn) =>
        sum + Number(txn.amount),
      0
    );

  // CATEGORY TOTALS

  const categoryTotals = {};

  debitTransactions.forEach(
    (txn) => {

      const category =
        txn.category || "Other";

      categoryTotals[category] =
        (categoryTotals[category] || 0)
        +
        Number(txn.amount);
    }
  );
  const categoryFrequency = {};

debitTransactions.forEach(
  (txn) => {

    const category =
      txn.category || "Other";

    categoryFrequency[category] =
      (categoryFrequency[category] || 0)
      + 1;
  }
);

let frequentCategory =
  "None";

let highestFrequency = 0;

for (const category
  in categoryFrequency) {

  if (
    categoryFrequency[category]
    > highestFrequency
  ) {

    highestFrequency =
      categoryFrequency[category];

    frequentCategory =
      category;
  }
}
  // TOP CATEGORY

  let topCategory = "None";

  let topAmount = 0;

  for (const category
    in categoryTotals) {

    if (
      categoryTotals[category]
      > topAmount
    ) {

      topAmount =
        categoryTotals[category];

      topCategory =
        category;
    }
  }
const safeToSpend =
  Math.max(
    budget - totalExpense,
    0
  );
  // BUDGET USAGE

  const budgetUsage =
    budget > 0
      ? (
          (totalExpense / budget)
          * 100
        ).toFixed(1)
      : 0;

  // LARGEST TRANSACTION

  let largestTransaction = 0;

  debitTransactions.forEach(
    (txn) => {

      if (
        Number(txn.amount)
        > largestTransaction
      ) {

        largestTransaction =
          Number(txn.amount);
      }
    }
  );

  // AVERAGE TRANSACTION

  const averageExpense =
    debitTransactions.length > 0
      ? (
          totalExpense /
          debitTransactions.length
        ).toFixed(2)
      : 0;

  return (

    <div className="insights-panel">

      <div className="insight-card">

        <h3>
          📊 Highest Spending
        </h3>

        <p>

          {topCategory}
          {" "}
          (
          ₹{topAmount}
          )

        </p>

      </div>

      <div className="insight-card">

        <h3>
          💸 Budget Usage
        </h3>

        <p>
          {budgetUsage}%
          of your monthly budget
          used
        </p>

      </div>

      <div className="insight-card">

        <h3>
          🧾 Average Expense
        </h3>

        <p>
          ₹{averageExpense}
        </p>

      </div>

   <div className="insight-card">

  <h3>
    💰 Safe to Spend
  </h3>

  <p>

    ₹{safeToSpend}

    {" "}
    remaining within
    your budget

  </p>

</div>

      <div className="insight-card">

        <h3>
          📈 Spending Status
        </h3>

        <p>

          {
            budgetUsage >= 90
              ? "Critical spending level"
              : budgetUsage >= 75
              ? "Approaching budget limit"
              : "Budget usage healthy"
          }

        </p>

      </div>

      <div className="insight-card">

  <h3>
    🔁 Most Frequent Category
  </h3>

  <p>

    {frequentCategory}
    {" "}
    (
    {highestFrequency}
    {" "}
    transactions
    )

  </p>

</div>

    </div>
  );
}

export default InsightsPanel;