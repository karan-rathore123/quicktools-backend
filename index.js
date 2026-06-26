require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const reminderRoute = require("./routes/reminder");
const startReminderCron = require("./cron/reminderCron");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("QuickTools Backend Running");
});

app.use("/reminder", reminderRoute);

startReminderCron();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
