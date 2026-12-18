import { Router } from 'express';
import Payroll from '../models/Payroll.js';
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
  if (req.query.month) filter.month = req.query.month;
  res.json(await Payroll.find(filter).populate('employee', 'name employeeId').sort({ month: -1 }));
});
router.post('/', allow('admin'), async (req, res) => {
  const { employee, month, basic, allowances = 0, deductions = 0 } = req.body;
  const netPay = Number(basic) + Number(allowances) - Number(deductions);
  if (netPay < 0) return res.status(400).json({ message: 'Deductions cannot exceed gross earnings' });
  res.status(201).json(await Payroll.create({ employee, month, basic, allowances, deductions, netPay }));
});
export default router;
