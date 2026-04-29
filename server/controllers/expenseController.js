import Expense from "../models/Expense.js";

export const getExpenses = async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
};

export const addExpense = async (req, res) => {
  const { title, amount, category, date } = req.body;

  const newExpense = await Expense.create({
    title,
    amount,
    category,
    date,
  });

  res.json(newExpense);
};

export const deleteExpense = async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted Successfully" });
};