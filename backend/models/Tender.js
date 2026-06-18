import mongoose from "mongoose";

const tenderSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  tenderName: String,
  companyName: String,
  email: {
    type: String,
    required: true
  },
  password: String,
  budget: Number,
  timePeriod: Number,
  location: String,
  status: {
    type: String,
    default: "Pending"
<<<<<<< HEAD
  },
  pin: {
    type: String
=======
>>>>>>> b28897f4c6b1b26cffa89780bfce76cd73dfa619
  }
}, { timestamps: true });

export default mongoose.model("Tender", tenderSchema);