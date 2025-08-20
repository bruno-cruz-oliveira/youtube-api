const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      require: [true, 'Recipient is required'],
      ref: 'User',
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      require: [true, 'Sender is required'],
      ref: 'User',
    },
    type: {
      type: String,
      required: [true, 'Notification type is required'],
      enum: ['SUBSCRIPTION', 'COMMENT', 'REPLY', 'VIDEO'],
    },
    Content: {
      type: String,
      required: [true, 'Content is required'],
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

//Compile the schema to form a model
const Notification = mongoose.model('Notification', NotificationSchema);

module.exports = Notification;
