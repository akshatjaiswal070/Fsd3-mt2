import { Router } from 'express';
import { createItem, getItems, getItem, updateItem, deleteItem } from '../controllers/item.controller.js';

const router = Router();
router.route('/').post(createItem).get(getItems);
router.route('/:id').get(getItem).put(updateItem).delete(deleteItem);
export default router;
