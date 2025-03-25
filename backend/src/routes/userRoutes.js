const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const validate = require('../middlewares/validation');
const authMiddleware = require('../middlewares/authMiddleware');
const { body, param, query } = require('express-validator');
const { getPatients, getDoctors } = require('../controllers/userController');


router.post('/users', [
  body('userName').notEmpty().withMessage('User name is required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
], validate, authMiddleware, userController.createUser);


router.get('/users', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
], validate, authMiddleware, userController.getUsers);


router.put('/users/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
  body('userName').optional().notEmpty().withMessage('User name is required'),
  body('email').optional().isEmail().withMessage('Invalid email'),
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
], validate, authMiddleware, userController.updateUser);


router.delete('/users/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
], validate, authMiddleware, userController.deleteUser);


router.get('/users/:id', [
  param('id').isMongoId().withMessage('Invalid user ID'),
], validate, authMiddleware, userController.getUserById);

router.get('/patients', validate, authMiddleware, getPatients);

router.get('/doctors',validate, authMiddleware, getDoctors);

module.exports = router;