import { Schema, model } from 'mongoose';

const ReportSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Compiled', 'Generating', 'Expired'],
      default: 'Compiled',
    },
    date: {
      type: String,
      required: true,
      default: 'Just now',
    },
    author: {
      type: String,
      required: true,
      default: 'Sarah Jenkins',
    },
    size: {
      type: String,
      required: true,
      default: '1.2 MB',
    },
  },
  {
    timestamps: true,
  }
);

export default model('Report', ReportSchema);
