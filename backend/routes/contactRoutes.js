import express from 'express';
import { getContactInfo, updateContactInfo, deleteContactInfo } from '../controllers/contactController.js';

const router = express.Router();

router.get('/', getContactInfo);
router.post('/', updateContactInfo);
router.delete('/', deleteContactInfo);

export default router;
