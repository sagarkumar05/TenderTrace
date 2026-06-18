import mongoose from "mongoose";

const materialSchema = new mongoose.Schema({
  productName: String,
  quantity: Number,
  unit: String,
  price: Number,
  total: Number,
  productImage: String,
  billImage: String,
  codeImage: String,
});

const dailyReportSchema = new mongoose.Schema(
  {
    projectId: {
      type: String,
      required: true,
      index: true,
    },

    materials: [materialSchema],

    reportDate: {
      type: Date,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// 🔥 ONLY ONE REPORT PER DAY PER PROJECT
dailyReportSchema.index(
  { projectId: 1, reportDate: 1 },
  { unique: true }
);

export default mongoose.model("DailyReport", dailyReportSchema);