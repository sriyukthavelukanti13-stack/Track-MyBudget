import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

function BudgetUsageChart({
  transactions,
  budget
}) {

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

  const remaining =
    budget - totalExpenses;

  const data = [
    {
      name: "Spent",
      value: totalExpenses
    },
    {
      name: "Remaining",
      value:
        remaining > 0
          ? remaining
          : 0
    }
  ];

  const COLORS = [
    "#ff8042",
    "#82ca9d"
  ];

  return (

    <div>

      <h2>Budget Usage Meter</h2>

      <PieChart
        width={400}
        height={350}
      >

        <Pie
          data={data}
          dataKey="value"
          innerRadius={70}
          outerRadius={120}
          label
        >

          {
            data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index]}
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

export default BudgetUsageChart;