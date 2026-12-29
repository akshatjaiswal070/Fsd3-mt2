import mongoose from 'mongoose';
import Item from '../models/Item.js';

export async function createItem(req, res) {
  try { return res.status(201).json(await Item.create({ ...req.body, status: 'Open' })); }
  catch (error) { return res.status(400).json({ message: error.message }); }
}

export async function getItems(req, res) {
  try {
    const query = {};
    if (req.query.reportType) query.reportType = req.query.reportType;
    if (req.query.category) query.category = req.query.category;
    if (req.query.search) query.itemName = { $regex: req.query.search, $options: 'i' };
    return res.json(await Item.find(query).sort({ createdAt: -1 }));
  } catch (error) { return res.status(500).json({ message: error.message }); }
}

export async function getItem(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item id' });
  const item = await Item.findById(req.params.id);
  return item ? res.json(item) : res.status(404).json({ message: 'Item not found' });
}

export async function updateItem(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item id' });
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return item ? res.json(item) : res.status(404).json({ message: 'Item not found' });
  } catch (error) { return res.status(400).json({ message: error.message }); }
}

export async function deleteItem(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid item id' });
  const item = await Item.findByIdAndDelete(req.params.id);
  return item ? res.json({ message: 'Item deleted' }) : res.status(404).json({ message: 'Item not found' });
}
