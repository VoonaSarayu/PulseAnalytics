import { Schema, model } from 'mongoose';

const DashboardMetricSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
    change: {
      type: String,
      required: true,
    },
    isPositive: {
      type: Boolean,
      required: true,
      default: true,
    },
    comparison: {
      type: String,
      required: true,
      default: 'vs last month',
    },
    sparkline: {
      type: [Number],
      required: true,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export default model('DashboardMetric', DashboardMetricSchema);
