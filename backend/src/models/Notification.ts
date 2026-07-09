import { Schema, model } from 'mongoose';

const NotificationSchema = new Schema(
  {
    text: {
      type: String,
      required: true,
    },
    date: {
      type: String,
      required: true,
      default: 'Just now',
    },
    type: {
      type: String,
      enum: ['Critical', 'Warning', 'Milestone'],
      default: 'Warning',
    },
    color: {
      type: String,
      required: true,
      default: 'bg-[#F7B500]/15 border-[#F7B500]/20 text-[#F7B500]',
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default model('Notification', NotificationSchema);
