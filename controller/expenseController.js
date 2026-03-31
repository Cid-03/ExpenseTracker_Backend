const { message } = require("statuses");
const Expense = require("../models/expenseModel");

// Create a New Expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    const userId = req.user;

    // Validate required fields
    if (!title || !amount || !category || !date) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // add Expenses
    const expense = await Expense.create({
      userId,
      title,
      amount,
      category,
      date,
    });

    res.status(201).json({
      success: true,
      message: "Expense added successfully",
      expense,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
// Delete an Expense
const deleteExpense = async (req, res) => {
  try {
    const expenseId = req.params.id;
    const userId = req.user;
    const expense = await Expense.findById({ _id: expenseId, userId });
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }
    await Expense.findByIdAndDelete(expenseId);
    res.status(200).json({
      success: true,
      message: "Expense deleted successfully",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Edit an Expense
const editExpense = async (req, res) => {
  try {
    const expenseId = req.params.id;
    const userId = req.user;
    const expense = await Expense.findOne({ _id: expenseId, userId });
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: "Expense not found",
      });
    }
    const { title, amount, category, date } = req.body;
    if (title !== undefined) {
      expense.title = title;
    }
    if (amount !== undefined) {
      expense.amount = amount;
    }
    if (category !== undefined) {
      expense.category = category;
    }
    if (date !== undefined) {
      expense.date = date;
    }
    await expense.save();
    res.status(200).json({
      success: true,
      message: "Expense updated successfully",
      expense,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Edit API Failed - Server Error",
    });
  }
};
// Get all Expenses of a User
const myExpenses = async (req, res) => {
  try {
    const userId = req.user;
    const expenses = await Expense.find({ userId });
    res.status(200).json({
      success: true,
      message: "Expenses fetched successfully",
      data: expenses,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
module.exports = { addExpense, deleteExpense, editExpense, myExpenses };
