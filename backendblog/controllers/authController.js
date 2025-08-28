const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const usertable = require('../models/Registration');
require('dotenv').config();


exports.handleRegistration = async (req, res) => {
  const { email, password, username } = req.body;

  try {
    // 🔐 Hash the password before saving
    const saltRounds = 10;
    //const hashedPassword = await bcrypt.hash(password, saltRounds);
  const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new usertable({
      username,
      email,
      password: hashedPassword, // ⬅️ Store hashed password
    });

    const saved = await newUser.save();

    res.status(201).json({ message: 'User Successfully Registered', user: saved });
  } catch (error) {
    res.status(500).json({ message: 'Error during registration', error });
  }
};


exports.handleLogin = async (req, res) => {
  const { username, password } = req.body;

  // 1. Basic input validation
  if (!username || !password) {
    return res.status(400).json({ message: 'username and password are required.' });
  }

  try {
    const user = await usertable.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Invalid user or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invali user or password.' });
    }

    // ✅ FIX: Properly close the jwt.sign() call with a parenthesis
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || 'your_jwt_secret',
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Error during login', error });
  }
};
