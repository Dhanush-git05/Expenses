function ExpenseCard({ item, deleteExpense }) {
  return (
    <div className="border p-4 rounded-xl shadow-sm flex justify-between items-center">
      <div>
        <h3 className="font-bold text-lg">
          {item.title}
        </h3>

        <p className="text-gray-600">
          Category: {item.category}
        </p>

        <p className="text-gray-500 text-sm">
          Date: {item.date}
        </p>
      </div>

      <div className="text-right">
        <p className="font-bold text-xl text-green-600">
          ₹{item.amount}
        </p>

        <button
          onClick={() => deleteExpense(item._id)}
          className="mt-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseCard;