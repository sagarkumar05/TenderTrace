import express from "express";
import multer from "multer";
import { createDailyReport } from "../controllers/dailyReportController.js";
import DailyReport from "../models/DailyReport.js";
import Worker from "../models/Worker.js";
import Tender from "../models/Tender.js";

console.log("Daily Report Routes Loaded");
const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, 
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new Error("Only images are allowed"), false);
  }

  cb(null, true);
};

const uploadWithFilter = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

router.post(
  "/",
  uploadWithFilter.fields([
    { name: "productImage", maxCount: 10 },
    { name: "billImage", maxCount: 10 },
    { name: "codeImage", maxCount: 10 },
  ]),
  createDailyReport
);

router.get("/today/:projectId", async (req, res) => {
  try {
    console.log("GET ROUTE HIT");

    const { projectId } = req.params;

    console.log("PROJECT:", projectId);

    const today = new Date();
    today.setHours(0,0,0,0);

    const report = await DailyReport.findOne({
      projectId,
      reportDate: today,
    });

    console.log("FOUND REPORT:", report);

    return res.json({
      success: true,
      submittedToday: !!report,
      report,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success:false,
      message:err.message,
    });
  }
});
router.get("/project-summary/:projectId", async (req, res) => {
  try {
    const { projectId } = req.params;

    // Tender Details
    const tender = await Tender.findOne({
      id: projectId,
    });

    if (!tender) {
      return res.status(404).json({
        success: false,
        message: "Tender not found",
      });
    }

    // Workers
    const workers = await Worker.find({
      tenderId: projectId,
    });

    // Reports
    const reports = await DailyReport.find({
      projectId,
    });

    let totalSpent = 0;

    reports.forEach((report) => {
      report.materials.forEach((material) => {
        totalSpent += Number(material.total || 0);
      });
    });

    const budgetLeft =
      Number(tender.budget || 0) - totalSpent;

    res.json({
      success: true,

      tender,

      totalWorkers: workers.length,

      totalSpent,

      budgetLeft,

      reports,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});
export default router;