import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import ExpenseCard from "./ExpenseCard";

function ExpenseList() {
  const { expenses, deleteExpense } = useContext(ExpenseContext);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-bold mb-4">
        Expense History
      </h2>

      <div className="space-y-4">
        {expenses.length > 0 ? (
          expenses.map((item) => (
            <ExpenseCard
              key={item._id}
              item={item}
              deleteExpense={deleteExpense}
            />
          ))
        ) : (
          <p>No expenses found</p>
        )}
      </div>
    </div>
  );
}

export default ExpenseList;