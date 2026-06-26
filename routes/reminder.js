const express = require("express");
const {
  createReminder,
  getUserReminders,
  getPendingReminders,
  markReminderSent,
  updateReminder,
  deleteReminder,
} = require("../controllers/reminderController");

const router = express.Router();

router.post("/", createReminder);
router.get("/pending", getPendingReminders);
router.get("/:telegramId", getUserReminders);
router.patch("/:id/sent", markReminderSent);
router.put("/:id", updateReminder);
router.delete("/:id", deleteReminder);

module.exports = router;
