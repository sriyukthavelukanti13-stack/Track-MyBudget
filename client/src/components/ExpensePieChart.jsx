import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

function ExpensePieChart({ transactions }) {

  // Filter only DEBIT transactions
  const debitTransactions =
    transactions.filter(
      (txn) => txn.type === "DEBIT"
    );

  // Group by category
  const categoryMap = {};

  debitTransactions.forEach((txn) => {

    const category =
      txn.category || "Other";

    if (!categoryMap[category]) {
      categoryMap[category] = 0;
    }

    categoryMap[category] +=
      Number(txn.amount);
  });

  // Convert to chart array
  const chartData =
    Object.keys(categoryMap).map(
      (category) => ({
        name: category,
        value: categoryMap[category]
      })
    );

  const COLORS = [
    "#8884d8",
    "#82ca9d",
    "#ffc658",
    "#ff8042",
    "#0088FE",
    "#FFBB28",
  ];

  return (

    <div>

      <h2>Expenses by Category</h2>

      <PieChart width={500} height={400}>

        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={140}
          label
        >

          {
            chartData.map((entry, index) => (

              <Cell
                key={index}
                fill={
                  COLORS[
                    index % COLORS.length
                  ]
                }
              />

            ))
          }

        </Pie>

        <Tooltip />

        <Legend />

      </PieChart>

    </div>
  );
}

export default ExpensePieChart;