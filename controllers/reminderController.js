const Reminder = require("../models/Reminder");

const createReminder = async (req, res) => {
  try {
    const reminder = await Reminder.create(req.body);

    res.status(201).json({
      success: true,
      reminder,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({
      telegramId: req.params.telegramId,
    }).sort({ remindAt: 1 });

    res.status(200).json({
      success: true,
      reminders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getPendingReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({
      sent: false,
      remindAt: { $lte: new Date() },
    }).sort({ remindAt: 1 });

    res.status(200).json({
      reminders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const markReminderSent = async (req, res) => {
  try {
    const reminder = await Reminder.findByIdAndUpdate(
      req.params.id,
      { sent: true },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found",
      });
    }

    res.status(200).json({
      success: true,
      reminder,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found",
      });
    }

    res.status(200).json({
      success: true,
      reminder,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findByIdAndDelete(req.params.id);

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Reminder deleted",
      reminder,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createReminder,
  getUserReminders,
  getPendingReminders,
  markReminderSent,
  updateReminder,
  deleteReminder,
};
