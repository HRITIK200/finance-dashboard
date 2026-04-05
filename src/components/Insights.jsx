import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const expenses = transactions.filter(t => t.type === "expense");

  const categoryMap = {};
  expenses.forEach(t => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const highestCategory = Object.keys(categoryMap).reduce((a, b) =>
    categoryMap[a] > categoryMap[b] ? a : b, "None"
  );

  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="bg-white dark:bg-gray-800 dark:text-white p-4 rounded-2xl">
      <h2 className="font-semibold mb-2">Insights</h2>

      <p>💸 Highest Spending Category: <b>{highestCategory}</b></p>
      <p>📊 Total Income: ₹{totalIncome}</p>
      <p>📉 Total Expense: ₹{totalExpense}</p>
      <p>💰 Savings: ₹{totalIncome - totalExpense}</p>
    </div>
  );
};

export default Insights;