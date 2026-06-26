const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema(
  {
    telegramId: {
      type: String,
      required: true,
    },

    text: {
      type: String,
      required: true,
      trim: true,
    },

    remindAt: {
      type: Date,
      required: true,
    },

    recurring: {
      type: Boolean,
      default: false,
    },

    recurrenceType: {
      type: String,
      enum: ["daily", "weekly", "monthly", null],
      default: null,
    },

    timezone: {
      type: String,
      default: "Asia/Kolkata",
    },

    sent: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Reminder", reminderSchema);