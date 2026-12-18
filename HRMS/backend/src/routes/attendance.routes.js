import { Router } from 'express';
import Attendance from '../models/Attendance.js';
import Employee from '../models/Employee.js';
import { protect, allow } from '../middleware/auth.middleware.js';
const router = Router();
router.use(protect);

async function ownEmployee(user) {
  return Employee.findOne({ email: user.email });
}
router.post('/checkin', async (req, res) => {
  const employee = await ownEmployee(req.user);
  if (!employee) return res.status(404).json({ message: 'Employee profile not found' });
  const date = new Date().toISOString().slice(0, 10);
  const existing = await Attendance.findOne({ employee: employee._id, date });
  if (existing?.checkIn) return res.status(409).json({ message: 'Already checked in today' });
  const record = existing || new Attendance({ employee: employee._id, date });
  record.checkIn = new Date();
  await record.save();
  res.status(201).json(record);
});
router.post('/checkout', async (req, res) => {
  const employee = await ownEmployee(req.user);
  if (!employee) return res.status(404).json({ message: 'Employee profile not found' });
  const date = new Date().toISOString().slice(0, 10);
  const record = await Attendance.findOne({ employee: employee._id, date });
  if (!record?.checkIn) return res.status(400).json({ message: 'Check in before checking out' });
  if (record.checkOut) return res.status(409).json({ message: 'Already checked out today' });
  record.checkOut = new Date();
  record.hours = Math.max(0, (record.checkOut - record.checkIn) / 3600000);
  await record.save();
  res.json(record);
});
router.get('/', async (req, res) => {
  let filter = {};
  if (req.user.role === 'employee') {
    const employee = await ownEmployee(req.user);
    if (!employee) return res.json([]);
    filter.employee = employee._id;
  }
  if (req.query.month) filter.date = { $regex: `^${req.query.month}` };
  res.json(await Attendance.find(filter).populate('employee', 'name employeeId').sort({ date: -1 }));
});
router.get('/reports/monthly', allow('admin', 'manager'), async (req, res) => {
  const month = req.query.month || new Date().toISOString().slice(0, 7);
  res.json(await Attendance.aggregate([
    { $match: { date: { $regex: `^${month}` } } },
    { $group: { _id: '$date', present: { $sum: 1 }, totalHours: { $sum: '$hours' } } },
    { $sort: { _id: 1 } }
  ]));
});
export default router;
