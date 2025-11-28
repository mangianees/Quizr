const express = require('express');
const router = express.Router();
const { createQuiz, getQuizzes, getAllTests } = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createQuiz);
router.get('/', getQuizzes);
router.get('/alltests', getAllTests);

module.exports = router;
