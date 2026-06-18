import Tender from "../models/Tender.js";
import Bill from "../models/Bill.js";
import Worker from "../models/Worker.js";
import Attendance from "../models/Attendance.js";
import Material from "../models/DailyReport.js";
import DailyReport from "../models/DailyReport.js";

export const getProjectDetails = async (req,res) => {

  try {

    const { id } = req.params;

    let project =
      await Tender.findOne({ id });

    let type = "tender";

    if(!project){

      project =
        await Bill.findOne({ id });

      type = "bill";
    }

    if(!project){

      return res.status(404).json({
        success:false,
        message:"Project not found"
      });
    }

    const workers =
      await Worker.find({
        tenderId:id
      });

    const attendance =
      await Attendance.find({
        tenderId:id
      });

    const materials =
      await Material.find({
        tenderId:id
      });

    const reports =
      await DailyReport.find({
        tenderId:id
      });

    res.json({

      success:true,

      type,

      project,

      workers,

      attendance,

      materials,

      reports

    });

  } catch(err){

    console.log(err);

    res.status(500).json({
      success:false,
      message:err.message
    });

  }

};