import { Router } from 'express';
import Department from '../models/Department.js';
import { protect, allow } from '../middleware/auth.middleware.js';
const router = Router();
router.use(protect);
router.get('/', async (_req, res) => res.json(await Department.find().populate('manager', 'name email').sort({ name: 1 })));
router.post('/', allow('admin'), async (req, res) => res.status(201).json(await Department.create(req.body)));
router.put('/:id', allow('admin'), async (req, res) => {
  const item = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Department not found' });
  res.json(item);
});
router.delete('/:id', allow('admin'), async (req, res) => {
  const item = await Department.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Department not found' });
  res.json({ message: 'Department deleted' });
});
export default router;
