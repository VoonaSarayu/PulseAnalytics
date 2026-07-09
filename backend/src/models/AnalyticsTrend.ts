import { Schema, model } from 'mongoose';

const AnalyticsTrendSchema = new Schema(
  {
    label: {
      type: String,
      required: true,
    },
    value: {
      type: Number,
      required: true,
      default: 0,
    },
    forecast: {
      type: Number,
      default: 0,
    },
    lowerBound: {
      type: Number,
      default: 0,
    },
    upperBound: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default model('AnalyticsTrend', AnalyticsTrendSchema);
