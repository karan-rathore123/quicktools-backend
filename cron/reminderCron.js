const cron = require("node-cron");
const axios = require("axios");
const Reminder = require("../models/Reminder");

function getNextReminderDate(reminder) {
  const nextDate = new Date(reminder.remindAt);

  if (reminder.recurrenceType === "daily") {
    nextDate.setDate(nextDate.getDate() + 1);
  } else if (reminder.recurrenceType === "weekly") {
    nextDate.setDate(nextDate.getDate() + 7);
  } else if (reminder.recurrenceType === "monthly") {
    nextDate.setMonth(nextDate.getMonth() + 1);
  }

  return nextDate;
}

function startReminderCron() {
  cron.schedule("* * * * *", async () => {
    console.log("⏰ Checking reminders...");

    try {
      const reminders = await Reminder.find({
        sent: false,
        remindAt: { $lte: new Date() },
      }).sort({ remindAt: 1 });

      for (const reminder of reminders) {
        try {
          await axios.post(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
              chat_id: reminder.telegramId,
              text: `⏰ Reminder\n\n${reminder.text}`,
            },
          );

          console.log(`Reminder sent to ${reminder.telegramId}`);

          if (reminder.recurring && reminder.recurrenceType) {
            await Reminder.findByIdAndUpdate(reminder._id, {
              remindAt: getNextReminderDate(reminder),
              sent: false,
            });
          } else {
            await Reminder.findByIdAndUpdate(reminder._id, { sent: true });
          }
        } catch (err) {
          console.error("Failed sending reminder:", err.message);
        }
      }
    } catch (error) {
      console.error("Cron error:", error.message);
    }
  });
}

module.exports = startReminderCron;
