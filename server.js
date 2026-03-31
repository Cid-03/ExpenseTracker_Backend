// Packages Required
const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");

app.use(express.json());
// Connect to MongoDB
connectDB();
// Routes
app.use("/api/user", require("./routes/userRoute"));
app.use("/api/expense", require("./routes/expenseRoute"));

app.get("/", (req, res) => {
  res.send("Welcome to Expense Tracker API. Hope you find it useful. ");
});
// Server listens on this port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port : ${PORT}`);
});
