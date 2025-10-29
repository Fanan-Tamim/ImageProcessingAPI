import express from 'express';
import { processImage } from '../controllers/imageController';

const router = express.Router();

router.get('/', processImage);

export default router;
