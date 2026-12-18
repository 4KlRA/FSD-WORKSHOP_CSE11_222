import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee', required: true },
  month: { type: String, required: true, match: /^\d{4}-\d{2}$/ },
  basic: { type: Number, min: 0, required: true },
  allowances: { type: Number, min: 0, default: 0 },
  deductions: { type: Number, min: 0, default: 0 },
  netPay: { type: Number, min: 0, required: true }
}, { timestamps: true });
schema.index({ employee: 1, month: 1 }, { unique: true });
export default mongoose.model('Payroll', schema);
