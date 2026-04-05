import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";
import AddTransaction from "../components/AddTransaction";
import Insights from "../components/Insights";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">

      <div className="bg-white dark:bg-gray-800 dark:text-white shadow-lg p-5 rounded-2xl hover:scale-105 transition">
        <h2 className="text-gray-500">Total Balance</h2>
        <p className="text-2xl font-bold text-blue-600">₹{balance}</p>
      </div>

      <div className="bg-white dark:bg-gray-800 dark:text-white shadow-lg p-5 rounded-2xl hover:scale-105 transition">
        <h2 className="text-gray-500">Total Income</h2>
        <p className="text-2xl font-bold text-green-600">₹{income}</p>
      </div>

      <div className="bg-white dark:bg-gray-800 dark:text-white shadow-lg p-5 rounded-2xl hover:scale-105 transition">
        <h2 className="text-gray-500">Total Expense</h2>
        <p className="text-2xl font-bold text-red-600">₹{expense}</p>
      </div>
      <Charts />
      <TransactionTable />
      <AddTransaction />
      <Insights />
    </div>
  );
};

export default Dashboard;