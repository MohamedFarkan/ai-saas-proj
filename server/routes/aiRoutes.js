import express from 'express';
import { generateArticle, generateImage, removeBackground, analyzeResume } from '../controllers/aiController.js';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/article', generateArticle);
router.post('/image', generateImage);
router.post('/remove-background', upload.single('image'), removeBackground);
router.post('/analyze-resume', upload.single('resume'), analyzeResume);

export default router;
