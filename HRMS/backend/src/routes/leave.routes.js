import { Router } from 'express';
import Leave from '../models/Leave.js';
import Employee from '../models/Employee.js';
import { protect, allow } from '../middleware/auth.middleware.js';
const router = Router();
router.use(protect);
router.get('/', async (req, res) => {
  const filter = {};
  if (req.user.role === 'employee') {
    const employee = await Employee.findOne({ email: req.user.email });
    if (!employee) return res.json([]);
    filter.employee = employee._id;
  }
  res.json(await Leave.find(filter).populate('employee', 'name employeeId department').populate('reviewedBy', 'name').sort({ createdAt: -1 }));
});
router.post('/', allow('employee'), async (req, res) => {
  const employee = await Employee.findOne({ email: req.user.email });
  if (!employee) return res.status(404).json({ message: 'Employee profile not found' });
  const { type, startDate, endDate, reason } = req.body;
  if (!type || !startDate || !endDate || !reason || new Date(endDate) < new Date(startDate))
    return res.status(400).json({ message: 'Provide valid leave details and date range' });
  res.status(201).json(await Leave.create({ employee: employee._id, type, startDate, endDate, reason }));
});
router.put('/:id/status', allow('admin', 'manager'), async (req, res) => {
  const { status, reviewNote } = req.body;
  if (!['Approved', 'Rejected'].includes(status)) return res.status(400).json({ message: 'Status must be Approved or Rejected' });
  const item = await Leave.findByIdAndUpdate(req.params.id,
    { status, reviewNote, reviewedBy: req.user._id }, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Leave request not found' });
  res.json(item);
});
export default router;
