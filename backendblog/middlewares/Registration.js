module.exports = function Registration(req, res, next) {
  const { email, password ,cpassword} = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  if(password !==cpassword)
  {
    return res.status(400).json({ message:'Passwoard and Comfirm Password Not matched!'})
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email format.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
  }

  next();
};
