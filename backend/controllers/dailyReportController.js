import DailyReport from "../models/DailyReport.js";

export const createDailyReport = async (req, res) => {
  try {
    const { projectId, data } = req.body;

    if (!projectId || !data) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const parsedData = JSON.parse(data);

    // normalize date (VERY IMPORTANT)
    const reportDate = new Date();
    reportDate.setHours(0, 0, 0, 0);

    // attach images
    parsedData.forEach((item, index) => {
      item.productImage = req.files?.productImage?.[index]?.filename || "";
      item.billImage = req.files?.billImage?.[index]?.filename || "";
      item.codeImage = req.files?.codeImage?.[index]?.filename || "";
    });

    // 🔥 direct insert (unique index will block duplicates)
    const report = await DailyReport.create({
      projectId,
      materials: parsedData,
      reportDate,
    });

    return res.status(201).json({
      success: true,
      report,
    });

  } catch (err) {
    // duplicate entry error handling
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Already submitted today",
      });
    }

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};