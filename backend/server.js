import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import tenderRoutes from "./routes/tenderRoutes.js";
<<<<<<< HEAD
import complaintRoutes from "./routes/complaintRoutes.js";
import workerRoutes from "./routes/workerRoutes.js";
=======
import billRoutes from "./routes/billRoutes.js";
import workerRoutes from "./routes/workerRoutes.js";
import attendanceRoutes from "./routes/attendance.js";
import dailyReportRoutes from "./routes/dailyReportRoutes.js";
import projectRoutes from "./routes/projectDetailsRoutes.js";

>>>>>>> update

dotenv.config();
connectDB();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
<<<<<<< HEAD

// ✅ ROUTES
=======
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));
app.use("/api/daily-report", dailyReportRoutes);
app.use("/api/bills", billRoutes);
>>>>>>> update
app.use("/api/tenders", tenderRoutes);
app.use("/api/workers", workerRoutes);
<<<<<<< HEAD

// ✅ TEST ROUTE (VERY IMPORTANT FOR DEBUG)
=======
app.use("/api/attendance", attendanceRoutes);
app.use("/api/project-details", projectRoutes);
>>>>>>> update
app.get("/", (req, res) => {
  res.send("API Running ✅");
});

<<<<<<< HEAD
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
=======
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
>>>>>>> update
});