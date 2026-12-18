import { Router } from 'express';
import { protect, allow } from '../middleware/auth.middleware.js';
import Employee from '../models/Employee.js';
import Department from '../models/Department.js';
import Attendance from '../models/Attendance.js';
import Leave from '../models/Leave.js';
import Payroll from '../models/Payroll.js';
const router = Router();
router.get('/', protect, allow('admin', 'manager'), async (_req, res) => {
  const month = new Date().toISOString().slice(0, 7);
  const [employees, departments, attendance, pendingLeaves, payroll] = await Promise.all([
    Employee.countDocuments({ status: 'Active' }),
    Department.countDocuments(),
    Attendance.countDocuments({ date: { $regex: `^${month}` } }),
    Leave.countDocuments({ status: 'Pending' }),
    Payroll.aggregate([{ $match: { month } }, { $group: { _id: null, total: { $sum: '$netPay' } } }])
  ]);
  res.json({ employees, departments, attendanceRecordsThisMonth: attendance, pendingLeaves, monthlyPayroll: payroll[0]?.total || 0 });
});
export default router;
