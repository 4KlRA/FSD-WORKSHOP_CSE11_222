import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  date: { type: String, required: true },
  checkIn: Date,
  checkOut: Date,
  hours: { type: Number, default: 0 },
  status: { type: String, enum: ['Present', 'Absent', 'Half-day'], default: 'Present' }
}, { timestamps: true });
schema.index({ employee: 1, date: 1 }, { unique: true });
export default mongoose.model('Attendance', schema);
