const express = require('express');
const { body } = require('express-validator');
const validate = require('../middlewares/validation');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/auth/register', [
  body('userName').notEmpty().withMessage('User name is required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
], validate, authController.register);


router.post('/auth/login', [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').notEmpty().withMessage('Password is required'),
], validate, authController.login);

router.post('/refresh-token', [
  body('token').notEmpty().withMessage('Refresh token is required'),
], authController.refreshToken);

module.exports = router;