const express = require('express');
const router = express.Router();
const Registration = require('../middlewares/Registration');
const { handleRegistration,handleLogin } = require('../controllers/authController');
const LoginvValidation= require('../middlewares/LoginValidation');

// Use middleware and then call controller
router.post('/registration', Registration, handleRegistration);
router.post('/login', LoginvValidation, handleLogin);

module.exports = router;

