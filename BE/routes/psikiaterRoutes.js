import express from 'express';
import {
  getAllPsikiater,
  getPsikiaterById,
  createPsikiater,
  updatePsikiater,
  deletePsikiater
} from '../controllers/psikiaterController.js';

const router = express.Router();

router.get('/', getAllPsikiater);
router.get('/:id', getPsikiaterById);
router.post('/', createPsikiater);
router.put('/:id', updatePsikiater);
router.delete('/:id', deletePsikiater);

export default router;