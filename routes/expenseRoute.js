const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  addExpense,
  deleteExpense,
  editExpense,
  myExpenses,
} = require("../controller/expenseController");
const router = express.Router();

router.post("/add", authMiddleware, addExpense);
router.delete("/delete/:id", authMiddleware, deleteExpense);
router.patch("/edit/:id", authMiddleware, editExpense);
router.get("/myexpenses", authMiddleware, myExpenses);

module.exports = router;
