import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, role, setTransactions } = useContext(AppContext);
  const [filter, setFilter] = useState("");

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  const handleDelete = (id) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 dark:text-white p-4 rounded-2xl">

      <div className="flex justify-between mb-4">
        <h2 className="font-semibold">Transactions</h2>

        <input
          type="text"
          placeholder="Search category..."
          className="border p-2 rounded"
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b  hover:bg-gray-100 transition">
            <th className="py-2 text-gray-600">Date</th>
            <th className="py-2 text-gray-600">Amount</th>
            <th className="py-2 text-gray-600">Category</th>
            <th className="py-2 text-gray-600">Type</th>
            {role === "admin" && <th>Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.map((t) => (
            <tr key={t.id} className="border-b  hover:bg-gray-100 transition">
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>

              {role === "admin" && (
                <td>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              )}

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
};

export default TransactionTable;