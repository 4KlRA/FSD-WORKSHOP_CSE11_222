import mongoose from 'mongoose';
const employeeSchema = new mongoose.Schema({
  employeeId: { type: String, required: true, unique: true, trim: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: String,
  department: { type: mongoose.Schema.Types.ObjectId, ref: 'Department' },
  designation: String,
  joiningDate: Date,
  salary: { type: Number, min: 0, default: 0 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  manager: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
export default mongoose.model('Employee', employeeSchema);
