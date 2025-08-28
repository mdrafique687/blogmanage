const express = require('express');
const router = express.Router();
const validateLogin = require('../middlewares/validateLogin');

// Controller or inline handler
router.post('/login', validateLogin, (req, res) => {
  // Proceed with login logic, e.g., checking credentials
  res.json({ message: 'Login validation passed. Proceeding...' });
});

module.exports = router;
