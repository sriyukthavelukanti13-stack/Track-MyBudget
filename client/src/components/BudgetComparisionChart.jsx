import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from "recharts";

function BudgetComparisonChart({
  transactions,
  budget
}) {

  const monthlyMap = {};

  transactions.forEach((txn) => {

    const date =
      new Date(
        txn.transaction_date || txn.date
      );

    const month =
      date.toLocaleString(
        "default",
        {
          month: "short",
          year: "numeric"
        }
      );

    if (!monthlyMap[month]) {

      monthlyMap[month] = {
        income: 0,
        expenses: 0,
        budget
      };
    }

    if (txn.type === "CREDIT") {

      monthlyMap[month].income +=
        Number(txn.amount);

    } else {

      monthlyMap[month].expenses +=
        Number(txn.amount);
    }

  });

  const chartData =
    Object.keys(monthlyMap).map(
      (month) => ({
        month,
        income:
          monthlyMap[month].income,
        expenses:
          monthlyMap[month].expenses,
        budget:
          monthlyMap[month].budget
      })
    );

  return (

    <div>

      <h2>
        Income vs Expenses vs Budget
      </h2>

      <BarChart
        width={750}
        height={400}
        data={chartData}
      >

        <CartesianGrid
          strokeDasharray="3 3"
        />

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Legend />

        <Bar
          dataKey="income"
          fill="#82ca9d"
        />

        <Bar
          dataKey="expenses"
          fill="#ff8042"
        />

        <Bar
          dataKey="budget"
          fill="#8884d8"
        />

      </BarChart>

    </div>
  );
}

export default BudgetComparisonChart;