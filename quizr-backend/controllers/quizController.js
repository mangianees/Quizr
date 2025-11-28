const { Quiz, Question } = require('../models/quizModel');

exports.createQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.create({ title: req.body.title });
    for (const q of req.body.questions) {
      await Question.create({ ...q, QuizId: quiz.id });
    }
    res.status(201).json({ message: 'Quiz created', quiz });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.findAll({ include: Question });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getAllTests = async (req, res) => {
  try {
    const quizzes = await Quiz.findAll({
      include: Question
    });
    res.json({ message: 'All tests fetched successfully', data: quizzes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

