import { Router } from 'express';
import Employee from '../models/Employee.js';
import { protect, allow } from '../middleware/auth.middleware.js';
const router = Router();
router.use(protect);

router.get('/', async (req, res) => {
  const filter = {};
  if (req.user.role === 'employee') {
    const own = await Employee.findOne({ email: req.user.email });
    return res.json(own ? [await own.populate('department', 'name')] : []);
  }
  if (req.query.search) filter.$or = [
    { name: { $regex: req.query.search, $options: 'i' } },
    { email: { $regex: req.query.search, $options: 'i' } },
    { employeeId: { $regex: req.query.search, $options: 'i' } }
  ];
  if (req.query.department) filter.department = req.query.department;
  res.json(await Employee.find(filter).populate('department', 'name').populate('manager', 'name email').sort({ createdAt: -1 }));
});
router.post('/', allow('admin'), async (req, res) => res.status(201).json(await Employee.create(req.body)));
router.put('/:id', allow('admin'), async (req, res) => {
  const item = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Employee not found' });
  res.json(item);
});
router.delete('/:id', allow('admin'), async (req, res) => {
  const item = await Employee.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Employee not found' });
  res.json({ message: 'Employee deleted' });
});
export default router;
